import sys


def count_winners(n, k, s):
    # Tickets 1..n that are divisible by k and have digit sum s.
    hits = 0
    for x in range(k, n + 1, k):
        y, t = x, 0
        while y:
            t += y % 10
            y //= 10
        if t == s:
            hits += 1
    return hits
    block = 10 ** (len(str(n)) // 2)
    top, rest = divmod(n, block)
    size = max(block, top + 1)
    digits = [0] * size
    for i in range(1, size):
        digits[i] = digits[i // 10] + i % 10
    table = {}
    for lo in range(block):
        key = digits[lo] * k + lo % k
        table[key] = table.get(key, 0) + 1
    total = 0
    for hi in range(top):
        want = s - digits[hi]
        if want >= 0:
            total += table.get(want * k + (-hi * block) % k, 0)  # viz: high
    want = s - digits[top]
    for lo in range(rest + 1):
        if digits[lo] == want and (top * block + lo) % k == 0:
            total += 1
    return total


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(count_winners(n, k, s))


main()
