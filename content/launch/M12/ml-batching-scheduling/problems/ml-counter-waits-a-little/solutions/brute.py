import sys


def finish_times(arrival, b, w, a, c):
    done = []
    queue = []
    coming = list(arrival)
    free_at = 0
    now = 0
    while len(done) < len(arrival):
        while coming and coming[0] <= now:
            queue.append(coming.pop(0))
        if queue and now >= free_at:
            if len(queue) >= b or now - queue[0] >= w:
                group = queue[:b]
                queue = queue[b:]
                free_at = now + a + c * len(group)
                done += [free_at] * len(group)
        now += 1
    return done


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, b, w, a, c = data[at:at + 5]
        at += 5
        print(*finish_times(data[at:at + n], b, w, a, c))
        at += n


main()
