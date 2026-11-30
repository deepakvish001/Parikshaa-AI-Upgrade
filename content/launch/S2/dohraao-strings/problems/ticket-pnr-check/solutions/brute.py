import sys

# Brute force: test every rule for every string, collect the names of the rules that fail,
# then print the first one in the fixed order. It does extra work, but it is hard to get the order wrong.
data = sys.stdin.read().split()
t = int(data[0])
for k in range(1, t + 1):
    s = data[k]
    failed = []
    if len(s) != 10:
        failed.append("LENGTH")
    if not all(c in "0123456789" for c in s):
        failed.append("NOT_DIGITS")
    if len(s) == 10 and all(c in "0123456789" for c in s):
        if sum(int(c) for c in s[:9]) % 10 != int(s[9]):
            failed.append("CHECKSUM")
    print(failed[0] if failed else "VALID")
