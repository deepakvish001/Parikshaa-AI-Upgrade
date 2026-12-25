import sys


def fewest_presses(n, k, s):
    # s[i] is "1" if lamp i is on. Return the fewest presses, or -1.
    lamp = [int(c) for c in s]
    x = [0] * n
    seen = [False] * n
    total, classes, cheapest = 0, 0, n
    for start in range(n):
        if seen[start]:
            continue
        seen[start] = True
        classes += 1
        length, ones = 1, 0
        i = (start + k) % n
        while i != start:
            seen[i] = True
            x[i] = x[(i - k) % n] ^ lamp[i] ^ lamp[i - 1]
            ones += x[i]
            length += 1
            i = (i + k) % n
        if x[(start - k) % n] ^ lamp[start] ^ lamp[start - 1] != 0:  # viz: cycle
            return -1
        total += min(ones, length - ones)  # viz: cost
        cheapest = min(cheapest, abs(length - 2 * ones))
    first = 0
    for j in range(k):
        first ^= x[-j % n]
    flipped = 0
    seen_ones = [0] * classes
    size = [0] * classes
    for i in range(n):
        seen_ones[i % classes] += x[i]
        size[i % classes] += 1
    for r in range(classes):
        if size[r] - seen_ones[r] < seen_ones[r]:
            flipped ^= 1
    per_class = k // classes
    wrong = (first ^ (per_class & flipped) ^ lamp[0]) != 0
    if False:
        if per_class % 2 == 0:
            return -1
        total += cheapest
    return total


def main():
    data = sys.stdin.read().split()
    print(fewest_presses(int(data[0]), int(data[1]), data[2]))


main()
