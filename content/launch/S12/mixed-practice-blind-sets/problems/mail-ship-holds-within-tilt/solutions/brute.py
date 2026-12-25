import sys


def main():
    data = sys.stdin.read().split()
    n, big, last = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:]]
    total = 0
    for mask in range(1 << n):
        tilt = 0
        for i in range(n):
            tilt += w[i] if mask >> i & 1 else -w[i]
            if abs(tilt) > big:
                break
        else:
            if abs(tilt) <= last:
                total += 1
    print(total)


main()
