import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, t = data[0], data[1]
    lost = set(data[2:2 + m])
    for x in data[2 + m:2 + m + t]:
        while True:
            v, position, good = x, 0, True
            while v:
                digit = (v + 1) % 3 - 1
                if digit != 0 and position in lost:
                    good = False
                    break
                v = (v - digit) // 3
                position += 1
            if good:
                break
            x += 1
        print(x)


main()
