import sys


def good_stretch(pos, reach, rate, budget):
    # Return the length of the affordable positions, or -1.
    bays = list(zip(pos, reach, rate))
    slope = 0
    for i, r in enumerate(rate):
        slope += r  # viz: bay

    def cost(x):
        return sum([r * ((x - p if x > p else p - x) - g) for p, g, r in bays if x - p > g or p - x > g])

    edge = 2000000
    low, high = -edge, edge
    while low < high:
        mid = (low + high) // 2
        if cost(mid + 1) >= cost(mid):
            high = mid
        else:
            low = mid + 1
    best = low
    if cost(best) > budget:
        return -1

    def end(side):
        far = side * edge
        f = cost(far)
        if f <= budget:
            return far + side * (budget - f) / slope
        inside, outside = best, far
        while abs(outside - inside) > 1:
            mid = (inside + outside) // 2
            if cost(mid) <= budget:
                inside = mid
            else:
                outside = mid
        a, b = cost(inside), cost(outside)
        return inside + side * (budget - a) / (b - a)

    import math
    return float(math.floor(end(1) + 1e-9) - math.ceil(end(-1) - 1e-9))  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, budget = data[0], data[1]
    v = data[2:2 + 3 * n]
    answer = good_stretch(v[0::3], v[1::3], v[2::3], budget)
    print(-1 if answer == -1 else "%.9f" % answer)


main()
