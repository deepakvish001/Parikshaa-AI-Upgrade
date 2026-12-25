import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:n + 1]
    near = [0] * n
    rest = data[n + 1:]
    for a, b in zip(rest[0::2], rest[1::2]):
        near[a - 1] |= 1 << (b - 1)
        near[b - 1] |= 1 << (a - 1)
    best = (0, 0)
    for chosen in range(1 << n):
        money, stalls, fine = 0, 0, True
        for i in range(n):
            if chosen >> i & 1:
                if bin(near[i] & chosen).count("1") > 1:
                    fine = False
                    break
                money += w[i]
                stalls += 1
        if fine and (money > best[0] or (money == best[0] and stalls < best[1])):
            best = (money, stalls)
    print(*best)


main()
