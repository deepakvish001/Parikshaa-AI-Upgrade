import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rows = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    order = sorted(range(n), key=lambda i: (0, rows[i][0] + rows[i][1]) if rows[i][0] <= rows[i][2]
                   else (1, -rows[i][2] - rows[i][1]))
    here = [False] * n
    out = []
    for c in data[2 + 3 * n:]:
        here[c - 1] = not here[c - 1]
        rolled = done = 0
        for i in order:
            if here[i]:
                a, r, b = rows[i]
                rolled += a
                done = max(done, rolled + r) + b
        out.append(done)
    print("\n".join(map(str, out)))


main()
