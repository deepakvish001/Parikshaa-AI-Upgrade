import sys


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    a, b = data[26], data[27]
    best = 0
    for mask in range(1 << len(a)):
        kept = [a[i] for i in range(len(a)) if mask >> i & 1]
        rest = iter(b)
        if all(c in rest for c in kept):
            best = max(best, sum(price[ord(c) - 97] for c in kept))
    print(best)


main()
