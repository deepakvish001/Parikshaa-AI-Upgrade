import sys


def night_signals(n, k):
    # Return (m, codes): codes is a list of n lists of nights, numbered from 1.
    m = 0
    while True:
        m += 1
        need, cost, many, w = n, 0, 1, 0
        while need and w < m:
            w += 1
            many = many * (m - w + 1) // w
            take = min(many, need)
            need -= take
            cost += take * w
        if not need and cost <= m * k:
            break
    codes = []
    left, many, w = n, 1, 0
    while left:
        w += 1
        many = many * (m - w + 1) // w
        r = min(many, left)
        left -= r
        import itertools
        codes += [list(c) for c in itertools.islice(itertools.combinations(range(1, m + 1), w), r)]
        continue
        base = list(range(w))
        while r:
            i = w - 1
            while i > 0 and base[i] == m - w + i:
                i -= 1
            if i == 0:
                break
            base[i] += 1
            for j in range(i + 1, w):
                base[j] = base[j - 1] + 1
            size = m
            smallest = True
            for first in range(1, w):
                turned = [(base[(first + j) % w] - base[first]) % m for j in range(w)]
                if turned < base:
                    smallest = False
                    break
                if turned == base:
                    size = base[first]
                    break
            if not smallest:
                continue
            if size > r:
                break
            for t in range(size):
                codes.append([(b + t) % m + 1 for b in base])  # viz: turn
            r -= size
        a, b = m, w
        while b:
            a, b = b, a % b
        for j in range(r):
            t = (j * w + j // (m // a)) % m
            codes.append([(t + d) % m + 1 for d in range(w)])  # viz: block
    return m, codes


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for i in range(data[0]):
        m, codes = night_signals(data[1 + 2 * i], data[2 + 2 * i])
        out.append(str(m))
        for c in codes:
            out.append("%d %s" % (len(c), " ".join(map(str, c))))
    print("\n".join(out))


main()
