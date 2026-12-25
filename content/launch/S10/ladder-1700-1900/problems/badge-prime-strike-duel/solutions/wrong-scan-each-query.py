import sys


def winning_moves(x, queries):
    limit = max(x) + 1
    spf = list(range(limit))
    for p in range(int(limit ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, limit, p))
    n = len(x)
    xors = [0] * (n + 1)
    have = [[0] * (n + 1) for _ in range(5)]
    for i, v in enumerate(x):
        total = 0
        row = [0, 0, 0, 0, 0]
        while v > 1:
            p, e = spf[v], 0
            while v % p == 0:
                v //= p
                e += 1
            total ^= e  # viz: pile
            for b in range(5):
                row[b] += e >> b & 1
        xors[i + 1] = xors[i] ^ total
        for b in range(5):
            have[b][i + 1] = have[b][i] + row[b]
    answer = []
    for l, r in queries:
        nim = 0
        for i in range(l, r + 1):
            nim ^= xors[i] ^ xors[i - 1]
        if nim == 0:
            answer.append(0)
        else:
            b = nim.bit_length() - 1
            answer.append(have[b][r] - have[b][l - 1])
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    x = data[2:2 + n]
    rest = data[2 + n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, winning_moves(x, queries))))


main()
