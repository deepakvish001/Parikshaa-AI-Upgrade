import sys


def kind(c):
    if c.isalpha():
        return 1
    return 2 if c.isdigit() else 0


def main():
    s = sys.stdin.read().split()[0]
    out = []
    for i, c in enumerate(s):
        k = kind(c)
        if k == 0:
            out.append(c)
            continue
        before = sum(1 for x in s[:i] if kind(x) == k)
        for x in s[::-1]:
            if kind(x) == k:
                if before == 0:
                    break
                before -= 1
        if k == 1:
            x = x.upper() if c.isupper() else x.lower()
        out.append(x)
    print("".join(out))


main()
