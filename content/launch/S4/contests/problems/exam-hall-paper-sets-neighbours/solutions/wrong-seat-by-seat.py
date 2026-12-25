import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        r, c, k = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        pairs = 0
        for seat in range(r * c):
            if seat % c + 1 < c and (seat + 1) % k == seat % k:
                pairs += 1
            if seat + c < r * c and (seat + c) % k == seat % k:
                pairs += 1
        print(pairs)


main()
