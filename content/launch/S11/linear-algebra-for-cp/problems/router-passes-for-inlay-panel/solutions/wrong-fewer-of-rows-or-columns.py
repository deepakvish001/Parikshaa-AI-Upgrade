import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    panel = data[2:2 + n]
    columns = ["".join(row[j] for row in panel) for j in range(m)]

    def group(lines):
        found = {}
        for i, line_ in enumerate(lines):
            if "1" in line_:
                found.setdefault(line_, set()).add(i)
        return found

    by_rows = group(panel)
    by_cols = group(columns)
    if len(by_rows) <= len(by_cols):
        passes = [("".join("1" if i in s else "0" for i in range(n)), row) for row, s in by_rows.items()]
    else:
        passes = [(col, "".join("1" if j in s else "0" for j in range(m))) for col, s in by_cols.items()]
    print(len(passes))
    for a, b in passes:
        print(a, b)


main()
