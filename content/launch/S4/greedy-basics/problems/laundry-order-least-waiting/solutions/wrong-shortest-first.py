import sys

# Tempting greedy: wash the quickest bag first (ties: smaller bag number), ignoring how many students
# wait for each bag. With bags (2 minutes, 1 student) and (3 minutes, 6 students) it washes bag 1 first:
# 1 * 2 + 6 * 5 = 32, but bag 2 first gives 6 * 3 + 1 * 5 = 23.
data = sys.stdin.read().split()
n = int(data[0])
t = [int(x) for x in data[1:1 + 2 * n:2]]
w = [int(x) for x in data[2:2 + 2 * n:2]]
order = sorted(range(n), key=lambda j: (t[j], j))
time = total = 0
for j in order:
    time += t[j]
    total += w[j] * time
print(total)
print(" ".join(str(j + 1) for j in order))
