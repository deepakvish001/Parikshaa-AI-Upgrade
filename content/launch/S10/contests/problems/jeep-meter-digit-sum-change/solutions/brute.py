import sys


def total(v):
    return sum(int(ch) for ch in str(v))


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        lo, hi, d, want = [int(v) for v in data[1 + 4 * i:5 + 4 * i]]
        count = 0
        for x in range(lo, hi + 1):
            if total(x + d) - total(x) == want:
                count += 1
        print(count)


main()
