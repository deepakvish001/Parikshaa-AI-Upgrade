# Return the slip for one order.


def main():
    for _ in range(int(input())):
        room, dish, rate = input().split()
        print(token_slip(int(room), dish, int(rate)))


main()
