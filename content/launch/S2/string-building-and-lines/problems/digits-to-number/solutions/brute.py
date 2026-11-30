import sys

# Brute force: cut the leading zeros off the text by hand (keep one digit if all are zeros),
# then double the number with school addition, digit by digit from the right.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    i = 0
    while i < len(s) - 1 and s[i] == "0":
        i += 1
    clean = s[i:]
    carry = 0
    digits = ""
    for ch in reversed(clean):
        d = 2 * (ord(ch) - ord("0")) + carry
        digits = str(d % 10) + digits
        carry = d // 10
    if carry:
        digits = str(carry) + digits
    out.append(clean + " " + digits)
print("\n".join(out))
