import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    for i in range(n):
        name, seat, fare = data[1 + 3 * i: 4 + 3 * i]
        print(f"{name.ljust(10, '.')}|{seat.rjust(4, '0')}|{format(float(fare), '.2f').rjust(9, '*')}")
    print(f"tickets {n}")


main()
