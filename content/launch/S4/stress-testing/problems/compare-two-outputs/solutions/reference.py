import sys


def clean(line):
    # Only spaces at the END of a line are ignored. Leading and inner spaces count.
    return line.rstrip(" ")


def show(line):
    return "missing" if line is None else "[" + line + "]"


def main():
    lines = sys.stdin.read().split("\n")
    tests = int(lines[0])
    pos = 1
    for t in range(1, tests + 1):
        a = int(lines[pos])
        brute = lines[pos + 1:pos + 1 + a]
        pos += 1 + a
        b = int(lines[pos])
        fast = lines[pos + 1:pos + 1 + b]
        pos += 1 + b
        rows = max(a, b)  # viz: test
        for j in range(rows):
            x = clean(brute[j]) if j < a else None  # None: this output has no line j + 1
            y = clean(fast[j]) if j < b else None
            if x != y:  # viz: line
                sys.stdout.write(f"DIFF test {t} line {j + 1}\nbrute: {show(x)}\nfast: {show(y)}\n")
                return
    sys.stdout.write("ALL MATCH\n")


main()
