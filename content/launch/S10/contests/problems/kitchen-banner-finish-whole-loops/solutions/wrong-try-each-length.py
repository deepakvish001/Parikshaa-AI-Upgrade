import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    extra = 0
    while True:
        total = n + extra
        for p in range(1, total // 2 + 1):
            if total % p == 0:
                fits = True
                for i in range(p, n):
                    if s[i] != s[i - p]:
                        fits = False
                        break
                if fits:
                    print(extra)
                    return
        extra += 1


main()
