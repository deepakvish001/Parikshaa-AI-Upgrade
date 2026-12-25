import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    code = data[2:2 + n]
    strength = data[2 + n:]
    best = 0
    for chosen in range(1 << n):
        mixed, total = 0, 0
        for i in range(n):
            if chosen >> i & 1:
                mixed |= code[i]
                total += strength[i]
        if mixed <= L:
            best = max(best, total)
    print(best)


main()
