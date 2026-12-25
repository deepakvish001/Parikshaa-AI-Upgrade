import sys


fare = 0
cash = 0


def open_window():
    mine = 0
    price = fare

    def sell(count):
        nonlocal mine
        global cash
        if mine + count < 0:
            return None
        mine += count
        cash += count * price
        return mine

    return sell


def close_day():
    global cash
    money = cash
    cash = 0
    return money


def main():
    global fare
    rows = sys.stdin.read().split("\n")
    q, fare = map(int, rows[0].split())
    windows = []
    for row in rows[1:q + 1]:
        words = row.split()
        if words[0] == "open":
            windows.append(open_window())
            print("window", len(windows))
        elif words[0] == "fare":
            fare = int(words[1])
            print("fare", fare)
        elif words[0] == "close":
            money = close_day()
            print(money, cash)
        else:
            result = windows[int(words[1]) - 1](int(words[2]))
            print("refused" if result is None else result, cash)


main()
