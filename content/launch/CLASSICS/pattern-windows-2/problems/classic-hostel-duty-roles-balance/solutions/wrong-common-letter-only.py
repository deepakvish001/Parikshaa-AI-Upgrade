import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    limit = n // 4
    c = max("BPSF", key=s.count)
    need = s.count(c) - limit
    if need <= 0:
        print(0)
        return
    at = [i for i, x in enumerate(s) if x == c]
    print(min(at[i + need - 1] - at[i] + 1 for i in range(len(at) - need + 1)))


main()
