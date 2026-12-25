import sys


def proper(t):
    depth = 0
    for ch in t:
        depth += 1 if ch == "O" else -1
        if depth < 0:
            return False
    return depth == 0


def main():
    s = sys.stdin.read().split()[0]
    total = 0
    for l in range(len(s)):
        for r in range(l + 1, len(s) + 1):
            block = s[l:r]
            ok = proper(block)
            for i in range(len(block)):
                if ok:
                    break
                other = "I" if block[i] == "O" else "O"
                ok = proper(block[:i] + other + block[i + 1:])
            total += ok
    print(total)


main()
