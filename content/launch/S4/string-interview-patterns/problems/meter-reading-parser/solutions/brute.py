import sys

# Plainly correct: cut out the sign and the digits, turn them into an exact (big) number, then clamp.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
res = []
for line in lines[1:n + 1]:
    s = line.lstrip(" ")
    sign = 1
    if s[:1] in ("+", "-"):
        sign = -1 if s[0] == "-" else 1
        s = s[1:]
    digits = ""
    for ch in s:
        if ch in "0123456789":
            digits += ch
        else:
            break
    value = 0
    for ch in digits:
        value = value * 10 + int(ch)
    res.append(max(-2**31, min(2**31 - 1, sign * value)))
print("\n".join(map(str, res)))
