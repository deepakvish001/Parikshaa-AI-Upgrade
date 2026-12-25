import sys


def derby_plan(limit, a, b, kind, slips):
    small = sorted(s for k, s in zip(kind, slips) if k == 1)
    big = sorted(s for k, s in zip(kind, slips) if k == 2)
    ps, pb = [0], [0]
    for s in small:
        ps.append(ps[-1] + s)
    for s in big:
        pb.append(pb[-1] + s)
    count, penalty = 0, 0
    for i in [min(len(small), limit // a)]:
        if i * a > limit:
            break
        j = min(len(big), (limit - i * a) // b)
        cost = a * i * (i + 1) // 2 + j * i * a + b * j * (j + 1) // 2 + 20 * (ps[i] + pb[j])  # viz: split
        if i + j > count or (i + j == count and cost < penalty):
            count, penalty = i + j, cost
    return count, penalty


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, a, b = data[:4]
    print(*derby_plan(limit, a, b, data[4::2], data[5::2]))


main()
