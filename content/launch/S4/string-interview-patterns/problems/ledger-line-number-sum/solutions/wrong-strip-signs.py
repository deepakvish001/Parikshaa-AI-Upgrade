import sys

# Mistake: strips every leading sign with lstrip("+-") and checks that the rest is digits. That
# accepts "+-20" and "--5", which have 2 signs and are words, not integers.
count, total = 0, 0
for tok in sys.stdin.read().split():
    rest = tok.lstrip("+-")
    if rest.isdigit():
        count += 1
        value = int(rest)
        total += -value if tok[0] == "-" else value
print(count, total)
