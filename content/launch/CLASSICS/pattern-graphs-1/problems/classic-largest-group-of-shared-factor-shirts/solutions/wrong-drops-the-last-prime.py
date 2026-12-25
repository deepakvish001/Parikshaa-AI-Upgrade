import sys


def largest_group(numbers):
    top = max(numbers)
    spf = list(range(top + 1))
    for i in range(int(top ** 0.5), 1, -1):
        spf[i * i::i] = [i] * ((top - i * i) // i + 1)
    parent = list(range(top + 1))

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in numbers:
        rest = x
        p = 2
        while p * p <= rest:
            if rest % p == 0:
                parent[root(p)] = root(spf[x])
                while rest % p == 0:
                    rest //= p
            p += 1
    size = [0] * (top + 1)
    best = 1
    for i in range(len(numbers)):
        if numbers[i] > 1:
            head = root(spf[numbers[i]])
            size[head] += 1  # viz: count
            if size[head] > best:
                best = size[head]
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(largest_group([int(x) for x in data[1:1 + n]]))


main()
