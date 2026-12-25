import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    bays = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    base = 2 + 2 * n
    cranes = [data[base + 3 * j: base + 3 * j + 3] for j in range(m)]
    masks = []
    for l, r, s in cranes:
        masks.append(sum(1 << i for i, (x, q) in enumerate(bays) if l <= x <= r))
    union = 0
    for mask in masks:
        union |= mask
    if union != (1 << n) - 1:
        print(-1)
        return
    need = []
    for group in range(1 << n):
        need.append(sum(bays[i][1] for i in range(n) if group >> i & 1))
    low, high = 1, sum(q for x, q in bays) * max(s for l, r, s in cranes)
    while low < high:
        t = (low + high) // 2
        ok = True
        for group in range(1, 1 << n):
            have = 0
            for j in range(m):
                if masks[j] & group:
                    have += t // cranes[j][2]
            if have < need[group]:
                ok = False
                break
        if ok:
            high = t
        else:
            low = t + 1
    print(low)


main()
