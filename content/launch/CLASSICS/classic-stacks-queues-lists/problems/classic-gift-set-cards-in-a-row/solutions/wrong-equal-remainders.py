import sys


def can_pack(n, k, cards):
    # cards holds n numbers. Return True if they split into packs of k in a row.
    if n % k:
        return False
    count = {}
    for card in cards:
        count[card % k] = count.get(card % k, 0) + 1
    return len(count) == k and len(set(count.values())) == 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print("YES" if can_pack(n, k, data[2:2 + n]) else "NO")


main()
