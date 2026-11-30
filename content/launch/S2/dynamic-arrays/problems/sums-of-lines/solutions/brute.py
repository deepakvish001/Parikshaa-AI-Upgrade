import sys

# Brute force: split the whole input into lines, use Python's own sum, and find the first
# largest sum with max and index.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
sums = []
for k in range(1, t + 1):
    line = lines[k] if k < len(lines) else ""
    nums = [int(w) for w in line.split()]
    sums.append(sum(nums))
    print(len(nums), sums[-1])
print(sums.index(max(sums)) + 1)
