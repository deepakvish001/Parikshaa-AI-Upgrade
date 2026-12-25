import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    r, c = data[0], data[1]
    middles = sorted(data[2 + i * c + c // 2] for i in range(r))
    print(middles[r // 2])


main()
