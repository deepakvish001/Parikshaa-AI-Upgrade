import sys


def share_bonus(money, bags):
    # Return a list: the rupees of each coolie.
    total = sum(bags)
    pay, rest = [], []
    for b in bags:
        share = float(money) * b / total
        whole, part = int(share), share - int(share)
        pay.append(whole)
        rest.append(part)
    left = money - sum(pay)
    order = sorted(range(len(bags)), key=lambda i: -rest[i])
    for i in order[:left]:
        pay[i] += 1  # viz: extra
    return pay


def main():
    data = sys.stdin.read().split()
    n, money = int(data[0]), int(data[1])
    bags = [int(x) for x in data[2:2 + n]]
    print(*share_bonus(money, bags))


main()
