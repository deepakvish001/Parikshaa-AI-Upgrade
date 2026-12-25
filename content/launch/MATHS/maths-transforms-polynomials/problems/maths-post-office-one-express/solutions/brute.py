import sys


def splits(letters):
    if not letters:
        yield []
        return
    rest = letters[1:]
    for mask in range(1 << len(rest)):
        mate = [rest[i] for i in range(len(rest)) if mask >> i & 1]
        left = [rest[i] for i in range(len(rest)) if not mask >> i & 1]
        for more in splits(left):
            yield [1 + len(mate)] + more


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    c = [0] + data[1:n + 1]
    e = [0] + data[n + 1:]
    p = 998244353
    answers = []
    for m in range(1, n + 1):
        total = 0
        for sizes in splits(list(range(m))):
            for chosen in range(len(sizes)):
                ways = e[sizes[chosen]]
                for i, size in enumerate(sizes):
                    if i != chosen:
                        ways = ways * c[size] % p
                total += ways
        answers.append(total % p)
    print(*answers)


main()
