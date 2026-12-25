import sys

data = sys.stdin.read().split()
n = int(data[0])
need = int(data[1])
found = []
for i in range(n):
    name = data[2 + 3 * i]
    runs = int(data[3 + 3 * i])
    balls = int(data[4 + 3 * i])
    if runs >= need:
        if runs - balls >= 0:
            found.append(name)
print(len(found))
for name in found:
    print(name)
