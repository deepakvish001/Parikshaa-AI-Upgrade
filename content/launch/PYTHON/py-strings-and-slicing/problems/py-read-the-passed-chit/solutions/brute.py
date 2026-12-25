import sys

s = sys.stdin.readline().strip()
k = int(sys.stdin.readline())
i = len(s) - 2
got = ""
while i >= 1:
    got += s[i]
    i -= k
print(got)
