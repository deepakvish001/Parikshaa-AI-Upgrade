import sys


def smallest_block(garland):
    # Return the shortest block that repeats 2 or more times to make garland, else "NONE".
    n = len(garland)
    for q in range(1, n // 2 + 1):
        if n % q == 0 and garland[:q] == garland[q:2 * q]:
            return garland[:q]
    return "NONE"
    pi = [0] * n
    for i in range(1, n):
        k = pi[i - 1]
        while k > 0 and garland[i] != garland[k]:
            k = pi[k - 1]
        if garland[i] == garland[k]:
            k += 1
        pi[i] = k  # viz: fill
    p = n - pi[n - 1]
    if p < n and n % p == 0:
        return garland[:p]
    return "NONE"


def main():
    garland = sys.stdin.read().split()[0]
    print(smallest_block(garland))


main()
