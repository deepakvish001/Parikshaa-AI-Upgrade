import sys
from collections import ChainMap


# Write the class Menu here.
class Menu:
    def __init__(self, base):
        pass
    def new_day(self):
        pass
    def end_day(self):
        return False
    def put(self, item, price):
        pass
    def off(self, item):
        return False
    def base_price(self, item, price):
        pass
    def get(self, item):
        return None
    def count(self):
        return 0


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    base = {}
    for i in range(1, n + 1):
        name, price = lines[i].split()
        base[name] = int(price)
    menu = Menu(base)
    for text in lines[n + 1:n + q + 1]:
        part = text.split()
        cmd = part[0]
        if cmd == "NEW":
            menu.new_day()
        elif cmd == "END":
            if not menu.end_day():
                print("no")
        elif cmd == "PUT":
            menu.put(part[1], int(part[2]))
        elif cmd == "OFF":
            if not menu.off(part[1]):
                print("no")
        elif cmd == "BASE":
            menu.base_price(part[1], int(part[2]))
        elif cmd == "GET":
            price = menu.get(part[1])
            print("-" if price is None else price)
        else:
            print(menu.count())


main()
