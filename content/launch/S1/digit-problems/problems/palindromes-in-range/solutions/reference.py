import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])
    b = int(data[1])
    count = 0
    for i in range(a, b + 1):
        t = i                           # viz: pick
        rev = 0
        while t > 0:
            rev = rev * 10 + t % 10     # viz: rev
            t = t // 10
        if rev == i:
            count = count + 1           # viz: count
    print(count)                        # viz: print


main()
