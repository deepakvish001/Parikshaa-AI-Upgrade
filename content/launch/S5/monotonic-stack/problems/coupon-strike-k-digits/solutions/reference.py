import sys


def smallest_after_strike(s, k):
    # Strike out exactly k digits of s so that the digits left, read in order, make the
    # smallest number. Leading zeros are dropped; nothing left (or only zeros) is "0".
    stack = []  # the digits we keep so far; while strikes are left, they never go down
    for c in s:
        # A bigger digit before a smaller one: striking the bigger one makes the number smaller.
        while k > 0 and stack and stack[-1] > c:
            stack.pop()
            k -= 1  # viz: strike
        stack.append(c)  # viz: keep
    if k > 0:
        # The kept digits never go down, so the biggest ones are at the end: strike the last k.
        del stack[len(stack) - k:]
    res = "".join(stack).lstrip("0")
    return res if res else "0"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        s = data[1 + 2 * q]
        k = int(data[2 + 2 * q])
        out.append(smallest_after_strike(s, k))
    sys.stdout.write("\n".join(out) + "\n")


main()
