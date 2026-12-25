import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    phone, card, total = {}, {}, {}
    for i in range(n):
        p, c = data[1 + 2 * i], data[2 + 2 * i]
        label = phone.get(p, card.get(c, i))
        phone[p] = label
        card[c] = label
        total[label] = total.get(label, 0) + 1
    print(len(total), max(total.values()))


main()
