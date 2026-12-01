import sys


# Wrong: the range check uses i < n instead of i <= n, so the last character
# (position n) is reported as OUT.
def nth_char(s, i):
    if 1 <= i < len(s):
        return s[i - 1]
    return "OUT"


data = sys.stdin.read().split()
s = data[0]
q = int(data[1])
print("\n".join(nth_char(s, int(data[2 + k])) for k in range(q)))
