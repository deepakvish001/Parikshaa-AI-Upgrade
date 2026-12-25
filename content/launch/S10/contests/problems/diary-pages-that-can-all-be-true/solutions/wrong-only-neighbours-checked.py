import sys


def count_runs(n, pages):
    # pages holds pairs (m, r). Return the number of believable runs.
    top = max(m for m, _ in pages) + 1
    low = [0] * top
    for p in range(int(top ** 0.5) + 1, 1, -1):
        if p * p < top:
            low[p * p::p] = [p] * len(range(p * p, top, p))
    powers = []
    for m, _ in pages:
        found = []
        x = m
        while x > 1:
            p = low[x] or x
            q = 1
            while x % p == 0:
                x //= p
                q *= p
                found.append(q)
        powers.append(found)
    held = [0] * top
    value = [0] * top
    total = 0
    left = 0
    for right in range(n):
        r = pages[right][1]
        for q in powers[right]:
            while held[q] and value[q] != r % q:
                for old in powers[left]:
                    held[old] -= 1
                left += 1  # viz: drop
        for q in range(len(held)):
            held[q] = 0
        for q in powers[right]:
            held[q] = 1
            value[q] = r % q
        total += right - left + 1  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_runs(data[0], list(zip(data[1::2], data[2::2]))))


main()
