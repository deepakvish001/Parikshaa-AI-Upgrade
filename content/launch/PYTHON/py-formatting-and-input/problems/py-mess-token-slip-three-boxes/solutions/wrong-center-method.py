def token_slip(room, dish, rate):
    return f"|{str(room).center(7, '*')}|{dish:.<12}|{rate:>6}|"


def main():
    for _ in range(int(input())):
        room, dish, rate = input().split()
        print(token_slip(int(room), dish, int(rate)))


main()
