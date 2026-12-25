def token_slip(room, dish, rate):
    return f"|{room:*^7}|{dish:.<12}|{str(rate):6}|"


def main():
    for _ in range(int(input())):
        room, dish, rate = input().split()
        print(token_slip(int(room), dish, int(rate)))


main()
