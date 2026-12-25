import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    coupons, wallet, q = data[0], data[1], data[2]
    visits = blocked = 0
    for i in range(q):
        meal, card = data[3 + 2 * i], data[4 + 2 * i]
        price = [0, 30, 65, 55][meal]
        log = "C"
        way = 0
        if card:
            if price == 0:
                way = 1
            else:
                log += "U"
                if coupons:
                    way = 2
                    coupons -= 1
                else:
                    log += "W"
                    if wallet >= price:
                        way = 3
                        wallet -= price
        visits += 1
        if way == 0:
            blocked += 1
        left = wallet // price if price else -1
        print(log, way, left, visits * 10000 + blocked)


main()
