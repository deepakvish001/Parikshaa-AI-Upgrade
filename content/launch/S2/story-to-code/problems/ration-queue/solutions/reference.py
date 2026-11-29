import sys


def finish_times(arrive, s):
    # One counter. A person starts at their arrival time or when the counter is
    # free, whichever is later, and finishes s minutes after starting.
    n = len(arrive)
    finish = [0] * n
    free = 0
    for i in range(n):
        start = max(arrive[i], free)
        finish[i] = start + s  # viz: serve
        free = finish[i]
    return finish


def longest_wait(arrive, finish, s):
    # The wait is the time in the queue before the counter starts on you.
    best = 0
    for i in range(len(arrive)):
        wait = finish[i] - arrive[i] - s
        if wait > best:
            best = wait
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = int(data[1])
    arrive = [int(x) for x in data[2:2 + n]]
    finish = finish_times(arrive, s)
    sys.stdout.write(" ".join(map(str, finish)) + "\n")
    sys.stdout.write(str(longest_wait(arrive, finish, s)) + "\n")


main()
