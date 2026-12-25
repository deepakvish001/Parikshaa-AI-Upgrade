import sys
import random


def restful_clips(n, left, right):
    change = [0] * (n + 2)
    for a, b in set(zip(left, right)):
        code = random.getrandbits(60) if (a, b) != (1, n) else 0
        change[a] ^= code
        change[b + 1] ^= code
    seen = {0: 1}
    on = picture = total = 0
    for t in range(1, n + 1):
        on ^= change[t]
        picture ^= on
        previous = seen.get(picture, 0)
        total += previous
        seen[picture] = previous + 1  # viz: minute
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(restful_clips(n, data[2::2], data[3::2]))


main()
