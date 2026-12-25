import sys


def best_strength(L, code, strength):
    # Return the largest total strength of a set of herbs whose OR of codes is at most L.
    masks = [L]
    for b in range(30):
        if L >> b & 1:
            masks.append((L ^ (1 << b)) | ((1 << b) - 1))
    herbs = list(zip(code, strength))
    best = 0
    for mask in range(L + 1):
        total = sum([s for c, s in herbs if c | mask == mask])  # viz: total
        best = max(best, total)  # viz: keep
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    print(best_strength(L, data[2:2 + n], data[2 + n:]))


main()
