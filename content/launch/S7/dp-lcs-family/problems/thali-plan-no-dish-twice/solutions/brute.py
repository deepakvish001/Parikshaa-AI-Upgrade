import sys


def main():
    data = sys.stdin.read().split()
    score, a, b = [int(x) for x in data[:26]], data[26], data[27]
    best = 0
    for mask in range(1 << len(a)):
        kept = [a[i] for i in range(len(a)) if mask >> i & 1]
        if any(x == y for x, y in zip(kept, kept[1:])):
            continue
        rest = iter(b)
        if all(c in rest for c in kept):
            best = max(best, sum(score[ord(c) - 97] for c in kept))
    print(best)


main()
