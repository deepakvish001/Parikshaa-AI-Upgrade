import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = n                               # viz: start
    found = False
    while not found:
        left = m // 1000
        right = m % 1000                # viz: split
        sl = 0
        t = left
        while t > 0:
            sl = sl + t % 10
            t = t // 10
        sr = 0
        t = right
        while t > 0:
            sr = sr + t % 10
            t = t // 10
        if sl == sr:                    # viz: check
            found = True                # viz: found
        else:
            m = m + 1                   # viz: next
    print(f"{m:06d}")                   # viz: print


main()
