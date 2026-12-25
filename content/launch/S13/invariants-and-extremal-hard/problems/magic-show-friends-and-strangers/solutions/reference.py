import sys


def fewest_pairs(n, k, pairs):
    # pairs is a list of (u, v), members are 1..n. Return the fewest friend pairs.
    odd = [0] * (n + 1)
    for u, v in pairs:
        odd[u] ^= 1
        odd[v] ^= 1  # viz: pair
    half = sum(odd) // 2
    m = len(pairs)
    if k % 4 == 2:
        return 0
    if k % 4 == 0:
        return m % 2
    if k % 4 == 3 or (m - half) % 2 == 0:
        return half
    return half + 1 if half > 0 else 3


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    out = []
    for _ in range(data[0]):
        n, k, m = data[at:at + 3]
        at += 3
        pairs = list(zip(data[at:at + 2 * m:2], data[at + 1:at + 2 * m:2]))
        at += 2 * m
        out.append(fewest_pairs(n, k, pairs))
    print("\n".join(map(str, out)))


main()
