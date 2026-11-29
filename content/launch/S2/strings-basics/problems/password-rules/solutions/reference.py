import sys

SPECIALS = "!@#$%^&*"


def is_special(ch):
    # Only these 8 symbols count as special; - _ . do not.
    for c in SPECIALS:
        if c == ch:
            return True
    return False


def check_password(p):
    n = len(p)
    has_upper = has_lower = has_digit = has_special = False
    for ch in p:
        if "A" <= ch <= "Z":
            has_upper = True
        elif "a" <= ch <= "z":
            has_lower = True
        elif "0" <= ch <= "9":
            has_digit = True
        elif is_special(ch):
            has_special = True
    # The rules are checked in the fixed order, and the first one that fails is the answer.
    if n < 8:  # viz: flags
        return "SHORT"
    if not has_upper:
        return "NO_UPPER"
    if not has_lower:
        return "NO_LOWER"
    if not has_digit:
        return "NO_DIGIT"
    if not has_special:
        return "NO_SPECIAL"
    return "STRONG"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        p = data[1 + k].decode()
        answer = check_password(p)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
