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
    values = range(1, top + 1)
    for a in values:
        left = 0.0
        add = 0.0
        for b in values:
            left = (row[b] + left + 1.0) * 0.5
            row[b] = left
            add += count[b] * left
        total[a] = add
        own[a] = row[a]  # viz: row
    return [float(sum(min(x, y) for y in need)) for x in need]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1:]]
    print(*("%.7f" % x for x in closing_days(n, need)))


main()
