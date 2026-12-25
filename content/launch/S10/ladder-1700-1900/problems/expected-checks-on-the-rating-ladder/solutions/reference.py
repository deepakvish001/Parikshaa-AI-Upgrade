import sys


M = 998244353


def expected_checks(levels, queries):
    inverse = [0] + [pow(v, M - 2, M) for v in range(1, 101)]
    total = [0]
    last = 0
    for a, b, c in levels:
        last = (100 + b * last + c * total[-1]) * inverse[a] % M
        total.append((total[-1] + last) % M)  # viz: step
    return [(total[t] - total[s]) % M for s, t in queries]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cut = 2 + 3 * n
    levels = list(zip(data[2:cut:3], data[3:cut:3], data[4:cut:3]))
    queries = list(zip(data[cut::2], data[cut + 1::2]))
    print("\n".join(map(str, expected_checks(levels, queries))))


main()
