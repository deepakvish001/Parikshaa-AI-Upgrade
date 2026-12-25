import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = sorted(int(x) for x in data[2:])
    import heapq
    size = [1] * n
    total = t[:]
    nxt = list(range(1, n + 1))
    prv = list(range(-1, n - 1))
    ver = [0] * n
    heap = []

    def push(i):
        j = nxt[i]
        if j < n:
            add = (size[i] + size[j]) * (total[i] + total[j]) - size[i] * total[i] - size[j] * total[j]
            heapq.heappush(heap, (add, i, j, ver[i], ver[j]))

    for i in range(n):
        push(i)
    groups = n
    while groups > k:
        _, i, j, a, b = heapq.heappop(heap)
        if ver[i] != a or ver[j] != b:
            continue
        size[i] += size[j]
        total[i] += total[j]
        ver[i] += 1
        ver[j] += 1
        nxt[i] = nxt[j]
        if nxt[j] < n:
            prv[nxt[j]] = i
        groups -= 1
        push(i)
        if prv[i] >= 0:
            push(prv[i])
    out = 0
    i = 0
    while i < n:
        out += size[i] * total[i]
        i = nxt[i]
    print(out)


main()
