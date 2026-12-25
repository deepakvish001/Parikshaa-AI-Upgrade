import sys


def main():
    s = sys.stdin.read().strip()
    paired = [False] * len(s)
    while True:
        last = -1
        found = False
        for i, ch in enumerate(s):
            if ch not in "()" or paired[i]:
                continue
            if ch == ")" and last >= 0 and s[last] == "(":
                paired[last] = paired[i] = True
                found = True
                break
            last = i
        if not found:
            break
    left = "".join(c for i, c in enumerate(s) if c not in "()" or paired[i])
    print(len(s) - len(left))
    print(left or "-")


main()
