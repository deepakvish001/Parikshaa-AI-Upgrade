import sys


def can_balance(s):
    # Return True if the slip can be read as balanced brackets.
    lo = hi = 0
    for i, ch in enumerate(s):
        lo += 1 if ch == "(" else -1
        hi += -1 if ch == ")" else 1
        if hi < 0:
            return False
        lo = max(lo, 0)  # viz: step
    return abs(s.count("(") - s.count(")")) <= s.count("*")


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        print("YES" if can_balance(s) else "NO")


main()
