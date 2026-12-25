import itertools
import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    rows = [data[3 + 4 * i:7 + 4 * i] for i in range(m + q)]
    rows = [(int(a) - 1, x, int(b) - 1, y) for a, x, b, y in rows]
    plans = [p for p in itertools.product("IO", repeat=n) if all(p[a] == x or p[b] == y for a, x, b, y in rows[:m])]
    print("".join("Y" if any(p[a] == x and p[b] == y for p in plans) else "N" for a, x, b, y in rows[m:]))


main()
