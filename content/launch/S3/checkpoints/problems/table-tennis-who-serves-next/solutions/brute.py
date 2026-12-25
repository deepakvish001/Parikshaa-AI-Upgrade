import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        k, m, a, b = map(int, data[1 + 4 * i:5 + 4 * i])
        x = y = side = 0
        while x < a or y < b:
            if x < a and (x <= y or y == b):
                x += 1
            else:
                y += 1
            if x >= m and y >= m:
                side = 1 - side
            elif (x + y) % k == 0:
                side = 1 - side
        print("AB"[side])


main()
