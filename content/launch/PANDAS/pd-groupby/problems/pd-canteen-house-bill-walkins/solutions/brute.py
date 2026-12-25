import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        named = {}
        guest_slips = 0
        guest_money = 0
        for _ in range(n):
            house, money = data[at], int(data[at + 1])
            at += 2
            if house == "-":
                guest_slips += 1
                guest_money += money
            else:
                old = named.get(house, (0, 0))
                named[house] = (old[0] + 1, old[1] + money)
        print(len(named) + (1 if guest_slips else 0))
        for house in sorted(named):
            print(house, named[house][0], named[house][1])
        if guest_slips:
            print("NaN", guest_slips, guest_money)


main()
