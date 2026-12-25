import sys


k, m = map(int, sys.stdin.read().split())
s = bytearray(b"a")
r = 1
while len(s) < m:
    r += 1
    old = len(s)
    s.append(96 + r)
    s += s[:old].swapcase()
print(chr(s[m - 1]))
