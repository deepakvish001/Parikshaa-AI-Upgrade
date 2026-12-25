import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2 * i]) - 1, int(data[3 + 2 * i]) - 1) for i in range(m)]
    good = 0
    for l in range(m):
        near = [[] for _ in range(n)]
        for r in range(l, m):
            u, v = edges[r]
            near[u].append(v)
            near[v].append(u)
            if r - l + 1 < n - 1:
                continue
            rail = [-1] * n
            rail[0] = 0
            stack = [0]
            reached = 1
            fine = True
            while stack and fine:
                x = stack.pop()
                for y in near[x]:
                    if rail[y] < 0:
                        rail[y] = 1 - rail[x]
                        reached += 1
                        stack.append(y)
                    elif rail[y] == rail[x]:
                        fine = False
            if fine and reached == n:
                good += 1
    print(good)


main()
