import sys


def main():
    data = sys.stdin.read().split()
    item = data[0]
    price = int(data[1])
    kind = data[2]                                          # viz: read
    card = item + " | Rs " + str(price) + " | " + kind      # viz: card
    print(card)                                             # viz: print


main()
