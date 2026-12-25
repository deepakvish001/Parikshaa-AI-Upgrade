import sys


def main():
    data = sys.stdin.read().split()
    k, T = int(data[0]), int(data[1])
    period = [int(x) for x in data[2:2 + k]]
    total = 0
    for second in range(1, T + 1):
        ringing = 0
        for p in period:
            if second % p == 0:
                ringing += 1
        if ringing == 1:
            total += 1
    print(total)


main()
