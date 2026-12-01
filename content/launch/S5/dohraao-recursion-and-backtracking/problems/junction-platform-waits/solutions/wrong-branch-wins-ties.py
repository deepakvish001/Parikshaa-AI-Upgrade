import sys


# Wrong: the merge takes the main-line train only when it is strictly earlier
# (main < branch). On a tie the branch-line train goes first, so when the two
# lines need different platform times, the waits come out different.
def platform_waits(main_times, branch_times, a, b):
    n, m = len(main_times), len(branch_times)
    i = j = 0
    free = waited = total = 0
    while i < n or j < m:
        if j == m or (i < n and main_times[i] < branch_times[j]):
            arrive, dur = main_times[i], a
            i += 1
        else:
            arrive, dur = branch_times[j], b
            j += 1
        start = max(arrive, free)
        if start > arrive:
            waited += 1
            total += start - arrive
        free = start + dur
    return waited, total


data = sys.stdin.read().split()
n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
w, t = platform_waits([int(x) for x in data[4:4 + n]], [int(x) for x in data[4 + n:4 + n + m]], a, b)
print(w, t)
