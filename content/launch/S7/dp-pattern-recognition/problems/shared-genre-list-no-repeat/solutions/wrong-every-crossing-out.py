import sys


def main():
    a, b = sys.stdin.read().split()
    best = 0
    for mask in range(1 << len(a)):
        chosen = [a[i] for i in range(len(a)) if mask >> i & 1]
        if len(chosen) <= best or any(x == y for x, y in zip(chosen, chosen[1:])):
            continue
        rest = iter(b)
        if all(letter in rest for letter in chosen):
            best = len(chosen)
    print(best)


main()
