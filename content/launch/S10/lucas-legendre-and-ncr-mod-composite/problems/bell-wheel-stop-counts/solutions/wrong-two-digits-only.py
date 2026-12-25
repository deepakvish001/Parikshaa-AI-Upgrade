import sys


def stop_counts(n, p):
    small = [[1]]
    for d in range(1, p):
        above = small[-1]
        small.append([1] + [(above[j - 1] + above[j]) % p for j in range(1, d)] + [1])
    ways = [0] * p
    ways[1] = 1
    rest = n
    steps = 0
    while rest and steps < 2:
        steps += 1
        d = rest % p
        rest //= p
        new = [0] * p
        for j in range(d + 1):
            c = small[d][j]  # viz: pick
            for x in range(1, p):
                new[x * c % p] += ways[x]
        ways = new
    ways[0] = n + 1 - sum(ways[1:])
    return ways


def main():
    n, p = (int(x) for x in sys.stdin.read().split())
    print(*stop_counts(n, p))


main()
