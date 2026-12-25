import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, a, b, p, q, x = map(int, lines[at].split())
        rows = [line.split(",") for line in lines[at + 2:at + 2 + n]]
        at += 2 + n
        tokens = [int(r[0]) for r in rows]
        first = tokens.index(a)
        last = tokens.index(b)
        print(" ".join(rows[i][1] for i in range(n) if first <= i <= last))
        print(" ".join(rows[i][1] for i in range(n) if p <= i + 1 <= q))
        print(rows[tokens.index(x)][2])


main()
