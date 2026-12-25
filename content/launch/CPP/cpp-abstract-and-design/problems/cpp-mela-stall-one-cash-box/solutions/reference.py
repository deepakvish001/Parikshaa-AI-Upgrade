import sys


def main():
    words = iter(sys.stdin.read().split())
    m, q = int(next(words)), int(next(words))
    money = [int(next(words)) for _ in range(m)]
    plates = [0] * m
    games = [0] * m
    for _ in range(q):
        op = next(words)
        i = int(next(words)) - 1
        if op == "s":
            price, qty = int(next(words)), int(next(words))
            money[i] += price * qty
            plates[i] += qty
        elif op == "g":
            fee, prize = int(next(words)), int(next(words))
            money[i] += fee
            games[i] += 1
            if prize <= money[i]:
                money[i] -= prize
                print("won")
            else:
                print("no")
        else:
            print(money[i], money[i], plates[i], games[i])
    print(sum(money))


main()
