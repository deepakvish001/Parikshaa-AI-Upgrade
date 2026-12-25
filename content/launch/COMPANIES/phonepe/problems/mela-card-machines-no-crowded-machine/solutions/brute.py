import sys
def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    value = d[1:1 + n]
    near = [[] for _ in range(n)]
    for i in range(1, n):
        p = d[n + i] - 1
        near[i].append(p)
        near[p].append(i)
    best = (0, 0)
    for mask in range(1 << n):
        ok = True
        total = 0
        count = 0
        for i in range(n):
            if mask >> i & 1:
                busy = sum(1 for j in near[i] if mask >> j & 1)
                if busy >= 2:
                    ok = False
                    break
                total += value[i]
                count += 1
        if ok and (total, -count) > best:
            best = (total, -count)
    print(best[0], -best[1])
main()
