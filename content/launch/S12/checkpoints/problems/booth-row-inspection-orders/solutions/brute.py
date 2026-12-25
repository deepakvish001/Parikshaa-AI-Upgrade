import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    windows = list(zip(data[1::2], data[2::2]))
    total = 0
    for order in permutations(range(n)):
        seen = set()
        ok = True
        for hour, booth in enumerate(order, 1):
            low, high = windows[booth]
            if not low <= hour <= high:
                ok = False
                break
            if seen and booth - 1 not in seen and booth + 1 not in seen:
                ok = False
                break
            seen.add(booth)
        total += ok
    print(total % 1000000007)


main()
