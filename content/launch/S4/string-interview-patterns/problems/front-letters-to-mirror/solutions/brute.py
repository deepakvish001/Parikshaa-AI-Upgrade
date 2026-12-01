import sys

# Try adding k = 0, 1, 2, ... letters. The only way to add k letters in front and get a mirror
# is to add the last k letters reversed; check that whole new name.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
for k in range(n):
    name = s[n - k:][::-1] + s
    if name == name[::-1]:
        print(k)
        print(name)
        break
