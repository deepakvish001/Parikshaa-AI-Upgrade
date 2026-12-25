import sys

DIGITS = set("0123456789")


def amount(s):
    s = s.strip(" ")
    sign = 1
    if s[:1] == "-":
        sign, s = -1, s[1:]
    parts = s.split(".")
    if len(parts) > 2 or not parts[0] or set(parts[0]) - DIGITS:
        return None
    paise = 0
    if len(parts) == 2:
        tail = parts[1]
        if len(tail) not in (1, 2) or set(tail) - DIGITS:
            return None
        paise = int(tail) * (10 if len(tail) == 1 else 1)
    return sign * (int(parts[0]) * 100 + paise)


lines = sys.stdin.read().split("\n")
total = 0
for i in range(1, int(lines[0]) + 1):
    value = amount(lines[i].replace("_", " ") if i < len(lines) else "")
    if value is None:
        print("INVALID")
    else:
        total += value
        print(value)
print("TOTAL", total)
