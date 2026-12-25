import sys


def count_echo_pairs(codes):
    n = len(codes)
    top = 100001
    mu = [0] * top
    mu[1] = 1
    plus = [[] for _ in range(top)]
    minus = [[] for _ in range(top)]
    for d in range(1, top):
        for x in range(2 * d, top, d):
            mu[x] -= mu[d]
        if mu[d]:
            side = plus if mu[d] > 0 else minus
            for x in range(d, top, d):
                side[x].append(d)
    count = [0] * top
    total = 0
    for g in range(1, n + 1):
        limit = n // g
        value = [0] * (limit + 1)
        members = 0
        for k in range(1, limit + 1):
            code = codes[k * g - 1]
            if code % g == 0:
                value[k] = code // g
                members += 1
        if members < 2:
            continue
        for d in range(1, limit + 1):
            sign = mu[d]
            if not sign or any(d % q == 0 for q in range(2, int(d ** 0.5) + 1)):
                continue
            group = [v for v in value[d::d] if v]
            if len(group) < 2:
                continue
            pairs = 0
            for v in group:
                for e in plus[v]:
                    pairs += count[e]
                    count[e] += 1  # viz: put
                for e in minus[v]:
                    pairs -= count[e]
                    count[e] += 1
            total += sign * pairs
            for v in group:
                for e in plus[v]:
                    count[e] = 0
                for e in minus[v]:
                    count[e] = 0
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_echo_pairs(data[1:1 + data[0]]))


main()
