import sys
import random


def close_pairs(m, tickets):
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    pw = [1]
    for _ in range(m):
        pw.append(pw[-1] * base % mod)
    times = {}
    for word in tickets:
        times[word] = times.get(word, 0) + 1
    codes = []
    by_hash = {}
    for word, c in ((w, 1) for w in tickets):
        h = 0
        for ch in word:
            h = (h * base + ord(ch)) % mod
        codes.append((word, c, h))
        by_hash[h] = c  # viz: put
    holes = {}
    total = 0
    for word, c, h in codes:
        for i in range(m):
            key = (h - ord(word[i]) * pw[m - 1 - i]) % mod
            total += c * holes.get(key, 0)
            holes[key] = holes.get(key, 0) + c
        for i in range(m - 1):
            d = ord(word[i + 1]) - ord(word[i])
            if d > 0:
                other = (h + d * (pw[m - 1 - i] - pw[m - 2 - i])) % mod
                total += c * by_hash.get(other, 0)  # viz: code
    return total


def main():
    data = sys.stdin.read().split()
    print(close_pairs(int(data[1]), data[2:]))


main()
