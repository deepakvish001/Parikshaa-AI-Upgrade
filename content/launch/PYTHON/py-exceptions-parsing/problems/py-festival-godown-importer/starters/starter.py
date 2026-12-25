import sys


# Write the class RowError and the function load_section(kind, rows, stock, tally) here.
class RowError(Exception):
    pass
def load_section(kind, rows, stock, tally):
    return 0


def main():
    text = sys.stdin.read().split("\n")
    stock = {}
    tally = {"ok": 0, "failed": 0, "rows": 0}
    out = []
    rows = []
    for number in range(1, int(text[0]) + 1):
        line = text[number]
        if line == "[end]":
            try:
                out.append(f"{name} ok {load_section(kind, rows, stock, tally)}")
            except RowError as e:
                out.append(f"{name} line {e.line} {e.reason} {type(e.__cause__).__name__}")
        elif line.startswith("["):
            kind, name = line[1:-1].split()
            rows = []
        else:
            rows.append((number, line))
    out.append(f"tally {tally['ok']} {tally['failed']} {tally['rows']}")
    out.extend(f"{item} {stock[item]}" for item in sorted(stock))
    print("\n".join(out))


main()
