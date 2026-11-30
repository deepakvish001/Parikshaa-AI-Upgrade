import sys


# Wrong: every person starts the moment they arrive, as if each had a counter of
# their own. The queue is ignored, so finish = arrival + s and nobody ever waits.
def finish_times(arrive, s):
    return [a + s for a in arrive]


def longest_wait(arrive, finish, s):
    best = 0
    for i in range(len(arrive)):
        best = max(best, finish[i] - arrive[i] - s)
    return best


data = sys.stdin.buffer.read().split()
n, s = int(data[0]), int(data[1])
arrive = [int(x) for x in data[2:2 + n]]
finish = finish_times(arrive, s)
print(" ".join(map(str, finish)))
print(longest_wait(arrive, finish, s))
