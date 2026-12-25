import sys

data = sys.stdin.read().split()
d, s, budget = int(data[0]), int(data[1]), int(data[2])
result = []
i = 0
while i < d:
    j = 0
    while j < s:
        cost = int(data[4 + 2 * i]) + int(data[4 + 2 * d + 2 * j])
        if not cost > budget:
            result.append(data[3 + 2 * i] + " " + data[3 + 2 * d + 2 * j])
        j += 1
    i += 1
print(len(result))
for row in result:
    print(row)
