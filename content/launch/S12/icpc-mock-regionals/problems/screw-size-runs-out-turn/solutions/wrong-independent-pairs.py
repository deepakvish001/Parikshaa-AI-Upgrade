import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    P = 998244353
    chance = [1]
    for x in c[1:]:
        p = c[0] * pow(c[0] + x, P - 2, P) % P
        new = [0] * (len(chance) + 1)
        for j, v in enumerate(chance):
            new[j] = (new[j] + v * (1 - p)) % P
            new[j + 1] = (new[j + 1] + v * p) % P
        chance = new
    print(*chance)


main()
