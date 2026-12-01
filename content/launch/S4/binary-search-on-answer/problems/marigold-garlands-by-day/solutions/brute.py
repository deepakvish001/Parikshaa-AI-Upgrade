import sys

# Plainly correct: try the days on which some flower opens, from the earliest, and for each day
# count the garlands with the greedy walk. The first day that gives m garlands is the answer.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
b = [int(v) for v in data[3:3 + n]]
ans = -1
for day in sorted(set(b)):
    made = 0
    run = 0
    for v in b:
        if v <= day:
            run += 1
            if run == k:
                made += 1
                run = 0
        else:
            run = 0
    if made >= m:
        ans = day
        break
print(ans)
