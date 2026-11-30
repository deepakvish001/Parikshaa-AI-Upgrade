import sys

# Brute force: for every employee, climb boss by boss with a loop and count.
# Nothing is remembered, so a chain of length d costs d steps for every person on it.
data = sys.stdin.read().split()
n = int(data[0])
boss = [0] + [int(x) for x in data[1:1 + n]]
levels = []
for i in range(1, n + 1):
    count = 0
    x = i
    while x != 0:
        count += 1
        x = boss[x]
    levels.append(count)
print(" ".join(map(str, levels)))
print(max(levels))
