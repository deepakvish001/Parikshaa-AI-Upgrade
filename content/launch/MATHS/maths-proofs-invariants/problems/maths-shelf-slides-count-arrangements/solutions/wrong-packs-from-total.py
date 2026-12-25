import sys


def count_shelves(k, shelf):
    # Return the number of reachable shelves modulo 1000000007.
    mod = 1000000007
    zeros = 0
    packs = 0
    run = 0
    cells = list(shelf + "0")  # one empty place at the end closes the last gap
    for i, ch in enumerate(cells):
        if ch == "1":
            run += 1  # viz: book
        else:
            packs += run
            zeros += 1  # viz: gap
            run = 0
    zeros -= 1  # the extra zero only closed the last gap
    packs //= k
    top = packs + zeros
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % mod
    below = fact[zeros] * fact[packs] % mod
    return fact[top] * pow(below, mod - 2, mod) % mod


def main():
    data = sys.stdin.read().split()
    print(count_shelves(int(data[1]), data[2]))


main()
