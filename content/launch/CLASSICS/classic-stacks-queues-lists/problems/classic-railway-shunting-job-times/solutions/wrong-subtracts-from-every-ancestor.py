import sys


def self_times(n, ids, kinds, times):
    # kinds[i] is True for a start line. Return the own time of each job 0..n-1.
    total = [0] * n
    running = []
    for job, starts, t in zip(ids, kinds, times):
        if starts:
            running.append([job, t, 0])
        else:
            job, begin, inner = running.pop()
            total[job] += t + 1 - begin - inner
            for below in running[-3:]:
                below[2] += t + 1 - begin
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ids = [int(x) for x in data[2::3]]
    kinds = [x == "start" for x in data[3::3]]
    times = [int(x) for x in data[4::3]]
    print(*self_times(n, ids, kinds, times))


main()
