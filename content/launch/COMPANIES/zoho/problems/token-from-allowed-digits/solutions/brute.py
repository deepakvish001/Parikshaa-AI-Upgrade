import sys


def main():
    keys, k = sys.stdin.read().split()
    k = int(k)
    allowed = set(keys)
    x = 0
    while k:
        x += 1
        if set(str(x)) <= allowed:
            k -= 1
    print(x)


main()
