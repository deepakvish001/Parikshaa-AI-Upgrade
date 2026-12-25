import sys


def main():
    lo, hi = sys.stdin.read().split()
    good = 0
    for x in range(int(lo), int(hi) + 1):
        stack = []
        for ch in str(x):
            if stack and stack[-1] == ch:
                stack.pop()
            else:
                stack.append(ch)
        if not stack:
            good += 1
    print(good % 1000000007)


main()
