import sys


s = sorted(sys.stdin.read().strip())
print(int(s[-1]) - int(s[0]))
