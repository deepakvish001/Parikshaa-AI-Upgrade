import sys


def main():
    lines = sys.stdin.read().split("\n")
    r, c, q = map(int, lines[0].split())
    rows = [list(map(int, lines[1 + i].split())) for i in range(r)]
    walkers = []

    def tree(n):
        a, b = divmod(n, c)
        if a % 2 == 1:
            b = c - 1 - b
        return rows[a][b]

    for line in lines[1 + r:1 + r + q]:
        p = line.split()
        if p[0] == "new":
            walkers.append([0, False])
        elif p[0] == "set":
            rows[int(p[1]) - 1][int(p[2]) - 1] = int(p[3])
        elif p[0] == "row":
            rows.append(list(map(int, p[1:])))
        elif p[0] == "twin":
            print(len(rows) * c)
        else:
            w = walkers[int(p[1]) - 1]
            over = w[1] or w[0] >= len(rows) * c
            if p[0] == "peek":
                print(-1 if over else tree(w[0]))
            elif p[0] == "next":
                if over:
                    w[1] = True
                    print("stop")
                else:
                    print(tree(w[0]))
                    w[0] += 1
            else:
                count = 0
                total = 0
                while not w[1] and w[0] < len(rows) * c:
                    count += 1
                    total += tree(w[0])
                    w[0] += 1
                w[1] = True
                print(count, total)


main()
