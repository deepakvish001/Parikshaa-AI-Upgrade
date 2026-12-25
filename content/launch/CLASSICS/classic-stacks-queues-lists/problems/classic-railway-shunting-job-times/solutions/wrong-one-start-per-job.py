import sys


def self_times(n, ids, kinds, times):
    # kinds[i] is True for a start line. Return the own time of each job 0..n-1.
    total = [0] * n
    begin = [0] * n
    inner = [0] * n
    running = []
    for job, starts, t in zip(ids, kinds, times):
        if starts:
            begin[job] = t
            inner[job] = 0
            running.append(job)
        else:
            running.pop()
            length = t + 1 - begin[job]
            total[job] += length - inner[job]
            if running:
                inner[running[-1]] += length
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ids = [int(x) for x in data[2::3]]
    kinds = [x == "start" for x in data[3::3]]
    times = [int(x) for x in data[4::3]]
    print(*self_times(n, ids, kinds, times))


main()
