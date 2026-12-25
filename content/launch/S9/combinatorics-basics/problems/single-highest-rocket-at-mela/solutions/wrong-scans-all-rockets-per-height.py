import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    mod = 1000000007
    total = 0
    for v in range(1, max(a) + 1):
        tall, low = 0, 1
        for x in a:
            if x >= v:
                tall += 1
            else:
                low = low * x % mod
        total = (total + tall * pow(v - 1, tall - 1, mod) * low) % mod if tall else total
    print(total)


main()
