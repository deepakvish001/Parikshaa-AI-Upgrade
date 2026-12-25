import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        made, wasted, price = data[1 + 3 * i:4 + 3 * i]
        percent = 100 * wasted / made
        letter = "ABCDEFGHIJK"[(100 * wasted // made) // 10]
        print(wasted * price, f"{percent:.2f}", letter)


main()
