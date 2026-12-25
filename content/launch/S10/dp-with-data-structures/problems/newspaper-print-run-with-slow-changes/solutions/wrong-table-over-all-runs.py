import sys


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    rows = [(int(data[3 * i + 3]), int(data[3 * i + 4]), int(data[3 * i + 5])) for i in range(n)]
    top = max(a for a, s, e in rows)
    table = None
    for a, s, e in rows:
        now = []
        for h in range(top + 1):
            today = s * (a - h) if a > h else e * (h - a)
            if table is None:
                now.append(today)
            else:
                now.append(today + min(table[max(0, h - up):min(top, h + down) + 1]))
        table = now
    print(min(table))


main()
