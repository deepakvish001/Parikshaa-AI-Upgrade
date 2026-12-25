import sys


def ready_time(n, time, rules):
    # rules is a list of (a, b): job b waits for job a. Jobs are 1..n, time[0] is job 1.
    after = [[] for _ in range(n)]
    waiting = [0] * n
    for a, b in rules:
        after[a - 1].append(b - 1)
        waiting[b - 1] += 1
    start = [0] * n
    finish = [0] * n
    queue = [i for i in range(n) if waiting[i] == 0]
    for job in queue:
        finish[job] = start[job] + time[job]  # viz: job
        for other in after[job]:
            start[other] = max(start[other], finish[job])
            waiting[other] -= 1
            if waiting[other] == 0:
                queue.append(other)
    return max(finish) if len(queue) == n else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    time = data[2 : 2 + n]
    rules = [(data[i], data[i + 1]) for i in range(2 + n, 2 + n + 2 * m, 2)]
    print(ready_time(n, time, rules))


main()
