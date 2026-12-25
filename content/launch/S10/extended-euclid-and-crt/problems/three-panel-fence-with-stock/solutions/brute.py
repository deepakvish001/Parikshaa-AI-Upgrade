import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, a, b, c, top_x, top_y, top_z = map(int, data[7 * i + 1:7 * i + 8])
        total = 0
        for z in range(top_z + 1):
            for x in range(top_x + 1):
                rest = n - a * x - c * z
                if rest < 0:
                    break
                if rest % b == 0 and rest // b <= top_y:
                    total += 1
        print(total)


main()
