import sys


def main():
    t, p = sys.stdin.read().split()
    i = j = 0
    while j < len(p):
        if j + 1 < len(p) and p[j + 1] == "*":
            while i < len(t) and p[j] in (t[i], "."):
                i += 1
            j += 2
        elif i < len(t) and p[j] in (t[i], "."):
            i += 1
            j += 1
        else:
            break
    print("YES" if i == len(t) and j == len(p) else "NO")


main()
