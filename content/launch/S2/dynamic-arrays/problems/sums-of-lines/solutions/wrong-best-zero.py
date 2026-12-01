import sys


# Wrong: starts the best sum at 0 and the best line at 0. When every line's sum is negative,
# no sum beats 0, so it prints 0, which is not a line number.
def best_line(sums):
    best_sum = 0
    best = 0
    for k in range(len(sums)):
        if sums[k] > best_sum:
            best_sum = sums[k]
            best = k + 1
    return best


lines = sys.stdin.read().split("\n")
t = int(lines[0])
sums = []
for k in range(1, t + 1):
    line = lines[k] if k < len(lines) else ""
    nums = [int(w) for w in line.split()]
    sums.append(sum(nums))
    print(len(nums), sums[-1])
print(best_line(sums))
