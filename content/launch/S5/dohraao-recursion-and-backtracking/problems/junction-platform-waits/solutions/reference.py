import sys


def platform_waits(main_times, branch_times, a, b):
    # Both lists are sorted. Merge them with two pointers: the train that arrives
    # first uses the platform first, and on a tie the main-line train goes first.
    n, m = len(main_times), len(branch_times)
    i = j = 0
    free = 0  # the minute the platform is free again
    waited = 0
    total = 0
    while i < n or j < m:
        if j == m or (i < n and main_times[i] <= branch_times[j]):
            arrive, dur = main_times[i], a  # viz: main
            i += 1
        else:
            arrive, dur = branch_times[j], b  # viz: branch
            j += 1
        # The train starts when it has arrived and the platform is free.
        start = max(arrive, free)
        wait = start - arrive
        if wait > 0:
            waited += 1
            total += wait
        free = start + dur  # viz: serve
    return waited, total


def main():
    data = sys.stdin.buffer.read().split()
    n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    main_times = [int(x) for x in data[4:4 + n]]
    branch_times = [int(x) for x in data[4 + n:4 + n + m]]
    waited, total = platform_waits(main_times, branch_times, a, b)
    print(waited, total)


main()
