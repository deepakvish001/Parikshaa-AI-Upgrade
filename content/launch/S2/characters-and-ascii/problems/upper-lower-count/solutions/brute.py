import sys

# Brute force: for each group, look up every character in a list of that group's characters.
s = sys.stdin.readline().rstrip("\r\n")
upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
lower = "abcdefghijklmnopqrstuvwxyz"
digits = "0123456789"
u = sum(1 for c in s if c in upper)
l = sum(1 for c in s if c in lower)
d = sum(1 for c in s if c in digits)
print(u, l, d, len(s) - u - l - d)
