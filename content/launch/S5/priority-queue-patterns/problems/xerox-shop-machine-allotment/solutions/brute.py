import sys

# Brute force: keep the free minute of every machine in a list and scan all of them for every job.
# O(n * m): correct, but too slow when both are 10^5.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    jobs = []
    for j in range(n):
        jobs.append((int(data[pos]), j, int(data[pos + 1])))
        pos += 2
    jobs.sort()
    free_at = [0] * (m + 1)
    done = [0] * (m + 1)
    wait = 0
    last = 0
    for s, j, d in jobs:
        pick = -1
        for mid in range(1, m + 1):
            if free_at[mid] <= s:
                pick = mid
                break
        if pick == -1:
            pick = 1
            for mid in range(2, m + 1):
                if free_at[mid] < free_at[pick]:
                    pick = mid
        start = max(s, free_at[pick])
        wait += start - s
        free_at[pick] = start + d
        done[pick] += 1
        last = max(last, start + d)
    best = 1
    for mid in range(2, m + 1):
        if done[mid] > done[best]:
            best = mid
    out.append(f"{wait} {last} {best}")
print("\n".join(out))
