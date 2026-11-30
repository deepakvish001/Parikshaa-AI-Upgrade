import sys

# Brute force: for every mark 0..100, count it by walking the whole list. Keep the first
# mark (smallest) whose count is bigger than the best so far.
data = sys.stdin.read().split()
n = int(data[0])
marks = [int(x) for x in data[1:1 + n]]
best_mark, best_count = -1, -1
for v in range(0, 101):
    c = 0
    for x in marks:
        if x == v:
            c += 1
    if c > best_count:
        best_mark, best_count = v, c
print(best_mark, best_count)
