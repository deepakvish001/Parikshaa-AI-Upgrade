import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        months = {}
        latest = 0
        for i in range(n):
            u, day = data[pos], data[pos + 1]
            pos += 2
            m = int(day[:4]) * 12 + int(day[5:7]) - 1
            latest = max(latest, m)
            months.setdefault(u, set()).add(m)
        groups = {}
        for u in months:
            groups.setdefault(min(months[u]), []).append(u)
        for g in sorted(groups):
            members = groups[g]
            row = ["%04d-%02d" % (g // 12, g % 12 + 1), str(len(members))]
            for i in range(1, k + 1):
                if g + i > latest:
                    row.append("NaN")
                else:
                    row.append("%.4f" % (sum(g + i in months[u] for u in members) / len(members)))
            print(*row)


main()
