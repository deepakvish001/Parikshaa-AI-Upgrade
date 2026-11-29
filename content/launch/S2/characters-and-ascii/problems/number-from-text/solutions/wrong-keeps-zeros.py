import sys


def to_number(s):
    n = 0
    for c in s:
        n = n * 10 + (ord(c) - ord("0"))
    return n


# Wrong: prints the text itself as the first number, so the leading zeros stay.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for s in data[1:1 + t]:
    out.append(f"{s} {to_number(s) + 1}")
print("\n".join(out))
