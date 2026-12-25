import sys


def count_erasable(s, m):
    # Return how many stretches of s can be erased.
    seen = {}
    seen[(1, 0)] = 1
    sign = 1
    shift = 0
    total = 0
    for ch in s:
        if ch == "R":
            shift = (shift + sign) % m
        sign = -sign
        key = (sign, shift)
        if key in seen:
            total += seen[key]  # viz: match
            seen[key] += 1
        else:
            seen[key] = 1  # viz: fresh
    return total


def main():
    data = sys.stdin.read().split()
    print(count_erasable(data[2], int(data[1])))


main()
