import sys
from heapq import heappush, heappop


def most_hacks(h, budget, wave, wind):
    n = len(wave)
    boats = sorted(zip(wave, wind), reverse=True)

    def cheapest(want):
        low, high = [], []
        easy = sorted(zip(wave, wind), key=min)[:want]
        x = max([a + 1 for a, b in easy if a <= b], default=0)
        y = max([b + 1 for a, b in easy if a > b], default=0)
        return x + y
        size = 0
        for a, b in boats:
            need = want - (n - size)
            y = -low[0] + 1 if need > 0 else 0
            best = min(best, a + 1 + y)
            size += 1
            if low and b < -low[0]:
                heappush(low, -b)
            else:
                heappush(high, b)
            keep = max(0, want - (n - size))
            while len(low) > keep:
                heappush(high, -heappop(low))
            while len(low) < keep:
                heappush(low, -heappop(high))
        best = min(best, -low[0] + 1)  # viz: cost
        return best

    lo, hi = 0, min(n, budget // h)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        total = cheapest(mid) + h * mid  # viz: try
        if total <= budget:
            lo = mid
        else:
            hi = mid - 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h, budget = data[:3]
    print(most_hacks(h, budget, data[3::2], data[4::2]))


main()
