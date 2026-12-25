import sys


def main():
    data = sys.stdin.read().split()
    b = int(data[1])
    product = 1
    for x in data[2:]:
        product *= int(x)
    zeros = 0
    while product % b == 0:
        product //= b
        zeros += 1
    print(zeros)


main()
