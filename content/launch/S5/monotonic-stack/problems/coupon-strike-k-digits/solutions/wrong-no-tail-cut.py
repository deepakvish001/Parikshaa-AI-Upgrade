import sys


# Wrong: strikes only when a smaller digit comes after a bigger one. If the digits never go
# down (like 12345), no strike happens and the leftover k is never used.
def smallest_after_strike(s, k):
    stack = []
    for c in s:
        while k > 0 and stack and stack[-1] > c:
            stack.pop()
            k -= 1
        stack.append(c)
    res = "".join(stack).lstrip("0")
    return res if res else "0"


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(smallest_after_strike(data[1 + 2 * q], int(data[2 + 2 * q])))
print("\n".join(out))
