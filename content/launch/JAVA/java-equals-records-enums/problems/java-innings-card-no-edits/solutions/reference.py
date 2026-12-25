import sys


def main():
    data = sys.stdin.read().split("\n")
    n, m, q = map(int, data[0].split())
    mine = list(map(int, data[1].split()))
    names = data[2].split()
    saved = []

    def save(runs, who):
        saved.append((tuple(runs), tuple(who), sum(runs)))

    def summary(v):
        runs, who, total = saved[v]
        return "%d %d %s" % (total, len(who), who[0])

    save(mine, names)
    out = []
    for line in data[3:3 + q]:
        p = line.split()
        t = p[0]
        if t == "1":
            out.append(str(saved[int(p[1]) - 1][0][int(p[2])]))
        elif t == "2":
            out.append(summary(int(p[1]) - 1))
        elif t == "3":
            mine[int(p[1])] = int(p[2])
            out.append(summary(0))
        elif t == "4":
            out.append(str(saved[int(p[1]) - 1][0][int(p[2])]))
        elif t == "5":
            names.append(p[2])
            out.append(summary(int(p[1]) - 1))
        elif t == "6":
            save(mine, names)
            out.append(str(len(saved)))
        else:
            v, i, x = int(p[1]) - 1, int(p[2]), int(p[3])
            runs = list(saved[v][0])
            runs[i] = x
            save(runs, saved[v][1])
            out.append(summary(v) + " " + str(saved[-1][2]))
    print("\n".join(out))


main()
