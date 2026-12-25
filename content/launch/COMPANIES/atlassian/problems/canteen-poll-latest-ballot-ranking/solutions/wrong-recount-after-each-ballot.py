import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, m = map(int, lines[0].split())
    current = {}
    table = [[0, 0, 0] for _ in range(m + 1)]
    when = [0] * (m + 1)
    for t in range(1, n + 1):
        part = lines[t].split()
        current[part[0]] = [int(x) for x in part[2:]]
        fresh = [[0, 0, 0] for _ in range(m + 1)]
        for choice in current.values():
            for place, dish in enumerate(choice):
                fresh[dish][place] += 1
        for dish in range(1, m + 1):
            if fresh[dish] != table[dish]:
                when[dish] = t
        table = fresh
    rows = []
    for dish in range(1, m + 1):
        a, b, c = table[dish]
        rows.append((-a, -b, -c, when[dish], dish))
    print(*[row[4] for row in sorted(rows)])


main()
