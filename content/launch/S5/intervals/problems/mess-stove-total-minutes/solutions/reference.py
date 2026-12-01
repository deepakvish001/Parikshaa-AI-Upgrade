import sys


def stove_report(jobs):
    # jobs: list of (l, r); the stove burns during [l, r), so a job ending at 20 and one starting at 20 join.
    jobs.sort()
    start, end = jobs[0]
    total = 0
    burns = 1
    for l, r in jobs[1:]:
        if l <= end:
            # Touches or overlaps the current burn: the flame never goes off. Keep the larger end.
            end = max(end, r)  # viz: extend
        else:
            # A real gap: the current burn is over. Count its minutes and light the stove again.
            total += end - start
            start, end = l, r
            burns += 1  # viz: new
    total += end - start
    return total, burns


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        jobs = []
        for _ in range(n):
            jobs.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        total, burns = stove_report(jobs)
        out.append(f"{total} {burns}")
    sys.stdout.write("\n".join(out) + "\n")


main()
