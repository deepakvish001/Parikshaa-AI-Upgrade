import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    blocked = data[2]
    near = [[] for _ in range(n)]
    for i in range(m):
        a, b, k = (int(x) for x in data[3 + 3 * i:6 + 3 * i])
        near[a - 1].append((b - 1, k))
        near[b - 1].append((a - 1, k))
    plan = [""] * n
    for i in range(n):
        for d in "LSC":
            if d != blocked[i] and all(not plan[j] or (plan[j] == d) == (k == 1) for j, k in near[i]):
                plan[i] = d
                break
        if not plan[i]:
            print("NO")
            return
    print("".join(plan))


main()
