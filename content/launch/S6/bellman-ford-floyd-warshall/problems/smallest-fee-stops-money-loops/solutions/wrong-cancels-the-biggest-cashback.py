import sys


def smallest_fee(n, flights):
    # flights is a list of (u, v, w). Return the smallest whole fee.
    def pays(fee):
        low = [0] * (n + 1)
        for _ in range(n):
            changed = False
            for u, v, w in flights:
                if low[u] + w + fee < low[v]:
                    low[v] = low[u] + w + fee
                    changed = True
            if not changed:
                return False
        return True

    left, right = 0, max(0, -min(w for _, _, w in flights))
    return right
    while left < right:
        mid = (left + right) // 2  # viz: guess
        if pays(mid):
            left = mid + 1  # viz: small
        else:
            right = mid  # viz: enough
    return left


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flights = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(smallest_fee(n, flights))


main()
