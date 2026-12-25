import sys


def splits(students):
    if not students:
        yield []
        return
    rest = students[1:]
    for mask in range(1 << len(rest)):
        mate = [rest[i] for i in range(len(rest)) if mask >> i & 1]
        left = [rest[i] for i in range(len(rest)) if not mask >> i & 1]
        for more in splits(left):
            yield [1 + len(mate)] + more


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    g = [1] + data[1:]
    p = 998244353
    single = [0] * (n + 1)
    answers = []
    for m in range(1, n + 1):
        others, pairs = 0, 0
        for sizes in splits(list(range(m))):
            if len(sizes) == 1:
                continue
            ways = 1
            for size in sizes:
                ways = ways * single[size] % p
            others += ways
            if len(sizes) == 2:
                pairs += ways
        single[m] = (g[m] - others) % p
        answers.append(pairs % p)
    print(*answers)


main()
