import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    halls = data[2]
    edges = [(int(data[3 + 2 * i]) - 1, int(data[4 + 2 * i]) - 1) for i in range(m)]
    total = halls.count("T") * halls.count("R")
    damages = []
    for closed in range(m):
        near = [[] for _ in range(n)]
        for i, (u, v) in enumerate(edges):
            if i != closed:
                near[u].append(v)
                near[v].append(u)
        seen = [False] * n
        still = 0
        for start in range(n):
            if seen[start]:
                continue
            seen[start] = True
            stack = [start]
            t = r = 0
            while stack:
                x = stack.pop()
                t += halls[x] == "T"
                r += halls[x] == "R"
                for y in near[x]:
                    if not seen[y]:
                        seen[y] = True
                        stack.append(y)
            still += t * r
        damages.append(total - still)
    if not damages:
        print(0, 0)
    else:
        print(max(damages), damages.count(max(damages)))


main()
