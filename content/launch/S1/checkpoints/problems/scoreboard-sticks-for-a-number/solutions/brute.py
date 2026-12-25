import sys


s = str(int(sys.stdin.read()))
table = dict(zip("0123456789", [6, 2, 5, 5, 4, 5, 6, 3, 7, 6]))
print(sum(table[c] for c in s))
