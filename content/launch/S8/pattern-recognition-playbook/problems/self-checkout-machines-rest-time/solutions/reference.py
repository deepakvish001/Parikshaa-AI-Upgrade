import sys


def fastest_checkout(t, B, c, r):
    # Return the fewest seconds to scan B books.
    def enough(T):
        books = 0
        for x in t:
            block = c * x + r
            full = T // block
            books += full * c + min(c, (T - full * block) // x)
            if books >= B:
                return True
        return False

    quick = min(t)
    low, high = 0, B * quick + (B - 1) // c * r
    while high - low > 1:
        mid = (low + high) // 2
        if enough(mid):
            high = mid  # viz: yes
        else:
            low = mid  # viz: no
    return high


def main():
    data = sys.stdin.read().split()
    m, B, c, r = [int(x) for x in data[:4]]
    t = [int(x) for x in data[4:]]
    print(fastest_checkout(t, B, c, r))


main()
