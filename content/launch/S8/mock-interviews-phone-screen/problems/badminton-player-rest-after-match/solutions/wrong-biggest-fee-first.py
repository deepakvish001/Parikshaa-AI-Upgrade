import sys


def best_earning(n, fee, rest):
    # fee[i] and rest[i] belong to tournament i in date order. Return the largest total.
    taken = []
    total = 0
    for i in sorted(range(n), key=lambda i: -fee[i])[:2000]:
        if all(j + rest[j] < i if j < i else i + rest[i] < j for j in taken):
            taken.append(i)
            total += fee[i]
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    fee = [int(x) for x in data[1:n + 1]]
    rest = [int(x) for x in data[n + 1:]]
    print(best_earning(n, fee, rest))


main()
