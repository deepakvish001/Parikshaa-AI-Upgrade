import sys

# Brute force: for each scan j, look back at every earlier scan. The first j that finds
# an equal earlier roll number is the first second scan.
data = sys.stdin.read().split()
n = int(data[0])
rolls = [int(x) for x in data[1:1 + n]]
answer = -1
for j in range(n):
    for i in range(j):
        if rolls[i] == rolls[j]:
            answer = rolls[j]
            break
    if answer != -1:
        break
print(answer)
