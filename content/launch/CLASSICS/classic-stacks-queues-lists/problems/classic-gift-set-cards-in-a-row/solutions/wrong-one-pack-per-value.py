import sys


def can_pack(n, k, cards):
    # cards holds n numbers. Return True if they split into packs of k in a row.
    if n % k:
        return False
    count = {}
    for card in cards:
        count[card] = count.get(card, 0) + 1
    for low in sorted(count):
        copies = min(count[low], 1)
        if copies == 0:
            continue
        for value in range(low, low + k):
            if count.get(value, 0) < copies:
                return False
            count[value] -= copies  # viz: take
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print("YES" if can_pack(n, k, data[2:2 + n]) else "NO")


main()
