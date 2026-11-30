import sys


def main():
    data = sys.stdin.read().split()
    a, t, f = int(data[0]), int(data[1]), int(data[2])   # viz: read
    full = a * 100 >= 75 * t                             # viz: full
    medical = f == 1 and a * 100 >= 60 * t               # viz: medical
    if full or medical:                                  # viz: decide
        ans = "ALLOWED"
    else:
        ans = "DETAINED"
    print(ans)                                           # viz: print


main()
