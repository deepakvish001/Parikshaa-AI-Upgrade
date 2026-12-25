import sys


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    rows = [(int(data[3 * i + 3]), int(data[3 * i + 4]), int(data[3 * i + 5])) for i in range(n)]
    top = max(a for a, s, e in rows)
    values = {0}
    for base in [0] + [a for a, s, e in rows]:
        for x in range(-n + 1, n):
            for y in range(abs(x) - n + 1, n - abs(x)):
                v = base + x * up + y * down
                if 0 <= v <= top:
                    values.add(v)
    table = None
    for a, s, e in rows:
        now = {}
        for h in values:
            today = s * (a - h) if a > h else e * (h - a)
            if table is None:
                now[h] = today
            else:
                now[h] = today + min(table[g] for g in values if h - up <= g <= h + down)
        table = now
    print(min(table.values()))


main()
