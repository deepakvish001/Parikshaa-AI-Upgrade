import sys


def plots_needed(n, pots):
    # Return one K for each value in pots.
    ds = [1]
    phis = [1]
    rest = n
    p = 2
    while rest > 1:
        if p * p > rest:
            p = rest
        if rest % p == 0:
            old = len(ds)
            power = 1
            weight = p - 1
            while rest % p == 0:
                rest //= p
                power *= p
                for i in range(old):
                    ds.append(ds[i] * power)
                    phis.append(phis[i] * weight)
                weight *= p
        p += 1
    pairs = list(zip(ds, phis))
    answer = []
    for s in pots:
        whole = sum(f * (n // d) for d, f in pairs)
        lo = hi = (s * n + whole - 1) // whole
        while lo < hi:
            mid = (lo + hi) // 2  # viz: try
            total = 0
            for d, f in pairs:
                total += f * (mid // d)
                if total >= s:
                    break
            if total >= s:
                hi = mid
            else:
                lo = mid + 1
        answer.append(lo)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pots = [int(x) for x in data[2:]]
    for k in plots_needed(n, pots):
        print(k)


main()
