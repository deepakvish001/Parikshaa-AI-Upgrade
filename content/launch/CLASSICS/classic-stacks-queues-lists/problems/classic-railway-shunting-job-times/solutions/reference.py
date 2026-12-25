import sys


def self_times(n, ids, kinds, times):
    # kinds[i] is True for a start line. Return the own time of each job 0..n-1.
    total = [0] * n
    running = []
    last = 0
    for job, starts, t in zip(ids, kinds, times):
        if starts:
            if running:
                total[running[-1]] += t - last
            running.append(job)  # viz: push
            last = t
        else:
            total[running.pop()] += t + 1 - last  # viz: pop
            last = t + 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ids = [int(x) for x in data[2::3]]
    kinds = [x == "start" for x in data[3::3]]
    times = [int(x) for x in data[4::3]]
    print(*self_times(n, ids, kinds, times))


main()
