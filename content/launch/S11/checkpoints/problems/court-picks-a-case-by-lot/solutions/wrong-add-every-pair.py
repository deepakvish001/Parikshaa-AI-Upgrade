import sys


def closing_days(n, need):
    # need[i] is the number of hearings of case i+1. Return n expected closing days.
    top = max(need)
    count = [0] * (top + 1)
    for x in need:
        count[x] += 1
    row = [0.0] * (top + 1)
    total = [0.0] * (top + 1)
    own = [0.0] * (top + 1)
    table = [row]
    for a in range(1, top + 1):
        left = 0.0
        line = [0.0]
        for b in range(1, top + 1):
            left = (table[a - 1][b] + left + 1.0) * 0.5
            line.append(left)
        table.append(line)
    out = []
    for x in need:
        days = x - table[x][x]
        for y in need:
            days += table[x][y]
        out.append(days)
    return out


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1:]]
    print(*("%.7f" % x for x in closing_days(n, need)))


main()
