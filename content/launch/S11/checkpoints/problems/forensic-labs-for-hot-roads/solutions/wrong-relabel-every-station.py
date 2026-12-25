import sys


def lab_damage(n, a, b, w):
    # Road j joins a[j] and b[j] with heat w[j]. Return the n totals for k = 1..n.
    boss = list(range(n + 1))
    size = [1] * (n + 1)
    heat = [0] * (n + 1)
    best = [0] * (n + 1)
    paths = []
    everything = 0
    for j in sorted(range(len(w)), key=w.__getitem__):
        x, y = a[j], b[j]
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        while boss[y] != y:
            boss[y] = boss[boss[y]]
            y = boss[y]
        if x == y:
            continue
        t = w[j]
        step_x = size[x] * (t - heat[x])
        step_y = size[y] * (t - heat[y])
        everything += step_x + step_y
        keep = best[x] + step_x
        drop = best[y] + step_y
        if keep < drop:
            keep, drop = drop, keep
        paths.append(drop)  # viz: merge
        if size[x] < size[y]:
            x, y = y, x
        for station in range(n + 1):
            if boss[station] == y:
                boss[station] = x
        size[x] += size[y]
        heat[x] = t
        best[x] = keep
    x = 1
    while boss[x] != x:
        x = boss[x]
    paths.append(best[x])
    paths.sort(reverse=True)
    totals = []
    for value in paths:
        everything -= value
        totals.append(everything)
    return totals


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(x) for x in data[2:]]
    print(*lab_damage(n, nums[0::3], nums[1::3], nums[2::3]))


main()
