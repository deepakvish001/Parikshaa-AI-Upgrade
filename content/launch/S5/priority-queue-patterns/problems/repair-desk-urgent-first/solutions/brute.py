import sys

# Brute force: play the day minute by minute. In every minute, among the jobs that have arrived and are
# not finished, work one minute on the first in the order (more urgent, earlier, smaller number).
# A pause is counted when the job worked on changes while the previous one still needs work.
# Correct, but the number of minutes can be about 10^11.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    jobs = []
    for j in range(n):
        jobs.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    rem = [L for _, L, _ in jobs]
    done = []
    wait = 0
    pauses = 0
    now = 0
    prev = -1
    while len(done) < n:
        avail = [j for j in range(n) if jobs[j][0] <= now and rem[j] > 0]
        if not avail:
            now = min(jobs[j][0] for j in range(n) if rem[j] > 0)
            prev = -1
            continue
        best = min(avail, key=lambda j: (-jobs[j][2], jobs[j][0], j))
        if prev != -1 and prev != best and rem[prev] > 0:
            pauses += 1
        rem[best] -= 1
        now += 1
        prev = best
        if rem[best] == 0:
            done.append(best + 1)
            wait += now - jobs[best][0] - jobs[best][1]
            prev = -1
    out.append(" ".join(map(str, done)))
    out.append(f"{wait} {pauses}")
print("\n".join(out))
