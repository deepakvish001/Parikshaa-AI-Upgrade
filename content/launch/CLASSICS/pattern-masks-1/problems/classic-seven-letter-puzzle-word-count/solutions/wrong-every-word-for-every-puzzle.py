import sys


data = sys.stdin.read().split()
w = int(data[0])
masks = []
for word in data[2 : 2 + w]:
    mask = 0
    for c in word:
        mask |= 1 << (ord(c) - 97)
    masks.append(mask)
answer = []
for puzzle in data[2 + w :]:
    first = 1 << (ord(puzzle[0]) - 97)
    allowed = 0
    for c in puzzle:
        allowed |= 1 << (ord(c) - 97)
    fit = 0
    for mask in masks:
        if mask & first and mask | allowed == allowed:
            fit += 1
    answer.append(fit)
print(*answer)
