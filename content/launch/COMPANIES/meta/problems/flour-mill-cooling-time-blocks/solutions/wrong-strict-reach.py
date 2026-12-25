import sys


def mill_blocks(n, q, jobs):
    # jobs is a list of (s, e). Return (runs, busy_minutes).
    order = sorted(jobs)
    start, end = order[0]
    runs, total = 1, 0
    for s, e in order:
        if s == start or s < end + (end - start) // q:
            end = max(end, e)  # viz: join
        else:
            total += end - start + (end - start) // q
            runs += 1
            start, end = s, e  # viz: join
    total += end - start + (end - start) // q
    return runs, total


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    jobs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    print(*mill_blocks(n, q, jobs))


main()
