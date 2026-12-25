import sys


def change(row, start, end, new):
    for _ in range(end - start + 1):
        row.pop(start - 1)
    place = start - 1
    for x in new:
        row.insert(place, x)
        place += 1


lines = sys.stdin.read().split("\n")
q = int(lines[0].split()[1])
row = [int(x) for x in lines[1].split()]
for j in range(q):
    nums = [int(x) for x in lines[2 + j].split()]
    change(row, nums[0], nums[1], nums[3:])
    total = 0
    for x in row:
        total += x
    print(len(row), total)
print(" ".join(map(str, row)) if row else "empty")
