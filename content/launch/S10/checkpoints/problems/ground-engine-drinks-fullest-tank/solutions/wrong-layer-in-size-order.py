import sys


def kth_litre(a, k):
    # Return (tank number from 1, litres left in it) for the k-th litre.
    def above(h):
        return sum(x - h for x in a if x > h)

    low, high = 1, max(a)
    while low < high:
        mid = (low + high) // 2
        if above(mid) < k:  # viz: probe
            high = mid
        else:
            low = mid + 1
    rest = k - above(low)
    for i, x in sorted(enumerate(a), key=lambda t: (-t[1], t[0])):
        if x >= low:
            rest -= 1  # viz: take
            if rest == 0:
                return i + 1, low - 1


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    print(*kth_litre(a, k))


main()
