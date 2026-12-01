import sys


def why_not(tok):
    # Returns "" when tok is a valid 32-bit integer written plainly, else the reason it is not.
    sign = tok[0] if tok[0] in "+-" else ""
    digits = tok[len(sign):]
    if digits == "":
        return "no digit after the sign"
    for ch in digits:
        if ch < "0" or ch > "9":
            return "a character that is not a digit"
    if digits[0] == "0" and (len(digits) > 1 or sign != ""):
        return "a leading zero or a signed zero"
    # At most 10 digits from here on, so the value is small enough to compare safely.
    if len(digits) > 10:
        return "more than 10 digits"
    limit = 2147483648 if sign == "-" else 2147483647
    if int(digits) > limit:
        return "outside the 32-bit range"
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for tok in data[1:1 + t]:
        reason = why_not(tok)
        if reason:
            out.append("NO")  # viz: no
        else:
            out.append("YES")  # viz: yes
    sys.stdout.write("\n".join(out) + "\n")


main()
