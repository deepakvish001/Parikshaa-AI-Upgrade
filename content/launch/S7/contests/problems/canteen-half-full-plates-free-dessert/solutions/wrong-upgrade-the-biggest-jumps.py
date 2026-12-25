import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[0], data[1], data[2]
    h, f = data[3::2], data[4::2]
    bill = sum(h)
    for d in sorted((y - x for x, y in zip(h, f)), reverse=True)[:k]:
        if bill >= t:
            break
        bill += d
    print(bill if bill >= t else -1)


main()
