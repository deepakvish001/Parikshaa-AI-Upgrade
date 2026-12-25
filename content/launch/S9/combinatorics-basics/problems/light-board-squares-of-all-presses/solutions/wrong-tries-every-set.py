import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x = data[1:]
    total = 0
    for mask in range(1 << len(x)):
        reading = 0
        rest, i = mask, 0
        while rest:
            if rest & 1:
                reading ^= x[i]
            rest >>= 1
            i += 1
        total = (total + reading * reading) % 1000000007
    print(total)


main()
