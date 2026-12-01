import sys


def is_digit(c):
    return "0" <= c <= "9"


def is_upper(c):
    return "A" <= c <= "Z"


def is_valid_roll(s):
    # Rule 1 first: exactly 7 characters. Only then is it safe to read s[0] to s[6].
    n = len(s)
    if n != 7:
        return False  # viz: length
    for i in range(7):
        c = s[i]
        if i == 2 or i == 3:
            ok = is_upper(c)
        else:
            ok = is_digit(c)
        if not ok:
            return False  # viz: bad
    return True  # viz: good


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = "VALID" if is_valid_roll(s) else "INVALID"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
