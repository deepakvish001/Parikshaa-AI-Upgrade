import sys


def search(n, k):
    m = 1
    while True:
        masks = sorted(range(1, 1 << m), key=lambda x: bin(x).count('1'))
        load = [0] * m
        chosen = []

        def pick(start):
            if len(chosen) == n:
                return True
            if sum(load) + (n - len(chosen)) > m * k:
                return False
            for i in range(start, len(masks) - (n - len(chosen)) + 1):
                nights = [d for d in range(m) if masks[i] >> d & 1]
                if any(load[d] == k for d in nights):
                    continue
                for d in nights:
                    load[d] += 1
                chosen.append([d + 1 for d in nights])
                if pick(i + 1):
                    return True
                chosen.pop()
                for d in nights:
                    load[d] -= 1
            return False

        if pick(0):
            return m, chosen
        m += 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    memo = {}
    for i in range(data[0]):
        key = (data[1 + 2 * i], min(data[1 + 2 * i], data[2 + 2 * i]))
        if key not in memo:
            memo[key] = search(*key)
        m, codes = memo[key]
        print(m)
        for c in codes:
            print(len(c), *c)


main()
