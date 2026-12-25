import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, gap = int(data[pos]), int(data[pos + 1])
        pos += 2
        users = {}
        for i in range(n):
            u, m, a = data[pos], int(data[pos + 1]), data[pos + 2]
            pos += 3
            users.setdefault(u, []).append((m, i, a))
        for u in sorted(users):
            visits = []
            for m, i, a in sorted(users[u]):
                if not visits or m - visits[-1][1] > gap or visits[-1][2]:
                    visits.append([m, m, False])
                visits[-1][1] = m
                if a == "pay":
                    visits[-1][2] = True
            print(u, len(visits), sum(v[2] for v in visits), max(v[1] - v[0] for v in visits))


main()
