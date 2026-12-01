import re
import sys

# Plainly correct, a different way: the format is "0", or an optional sign and a digit 1-9 followed
# by more digits. Python integers never overflow, so the range check is a plain comparison.
data = sys.stdin.read().split()
t = int(data[0])
for tok in data[1:1 + t]:
    ok = re.fullmatch(r"0|[+-]?[1-9][0-9]*", tok) is not None and -2**31 <= int(tok) <= 2**31 - 1
    print("YES" if ok else "NO")
