# A different way: write every ticket as 6 characters with leading zeros and add the
# characters of the 2 halves. It tries n, n + 1, ... up to 999999 (which is lucky).
import sys

n = int(sys.stdin.read().split()[0])
for m in range(n, 1000000):
    s = str(m).zfill(6)
    if sum(int(c) for c in s[:3]) == sum(int(c) for c in s[3:]):
        print(s)
        break
