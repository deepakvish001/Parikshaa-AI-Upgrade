import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    at = 2
    for i in range(2, n + 1):
        p = int(data[at])
        at += 1
        near[p].append(i)
        near[i].append(p)
    for _ in range(q):
        k = int(data[at])
        halls = [int(x) for x in data[at + 1:at + 1 + k]]
        at += 1 + k
        total = [0] * (n + 1)
        for start in halls:
            far = [-1] * (n + 1)
            far[start] = 0
            queue = [start]
            for x in queue:
                total[x] += far[x]
                for y in near[x]:
                    if far[y] < 0:
                        far[y] = far[x] + 1
                        queue.append(y)
        least = min(total[1:])
        print(least, total[1:].count(least))


main()
