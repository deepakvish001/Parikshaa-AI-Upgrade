import sys


def main():
    data = sys.stdin.read().split()
    s, p = data[0], data[1]
    m = len(p)
    total = 0
    for i in range(len(s) - m + 1):
        piece = s[i:i + m]
        ok = piece == p
        for j in range(m - 1):
            if ok:
                break
            ok = piece == p[:j] + p[j + 1] + p[j] + p[j + 2:]
        total += ok
    print(total)


main()
