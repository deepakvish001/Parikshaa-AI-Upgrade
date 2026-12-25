import sys


def count_plates(thalis):
    # thalis[i] is the list of dish counts of type i. Return the number of plates modulo 1000000007.
    mod = 1000000007
    total = 0
    for sections in thalis:
        plates = 1
        for c in sections:
            plates = plates * c % mod  # viz: pick
        total = (total + plates) % mod
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    thalis = []
    for _ in range(data[0]):
        m = data[pos]
        thalis.append(data[pos + 1:pos + 1 + m])
        pos += 1 + m
    print(count_plates(thalis))


main()
