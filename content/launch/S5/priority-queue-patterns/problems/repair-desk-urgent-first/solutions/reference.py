import heapq
import sys


def run_desk(arrive, need, urg):
    # Job j comes first in the order (-urg, arrive, j): more urgent, then earlier, then smaller number.
    # Event loop: the technician works on `running` until it finishes or until the next arrival,
    # whichever is first. At an arrival, if the best waiting job comes before `running`, he pauses it.
    # A paused job goes back into the heap with the minutes it still needs (rem).
    # Returns (job numbers in the order they finish, total waiting minutes, number of pauses).
    n = len(arrive)
    order = sorted(range(n), key=lambda j: (arrive[j], j))
    rem = list(need)
    heap = []
    done = []
    total_wait = 0
    pauses = 0
    now = 0
    nxt = 0  # the next job in arrival order that has not arrived yet
    running = -1
    while len(done) < n:
        if running == -1:
            if not heap and nxt < n:
                now = max(now, arrive[order[nxt]])  # idle until the next arrival
            while nxt < n and arrive[order[nxt]] <= now:
                j = order[nxt]
                heapq.heappush(heap, (-urg[j], arrive[j], j))
                nxt += 1
            running = heapq.heappop(heap)[2]
        end = now + rem[running]
        if nxt == n or end <= arrive[order[nxt]]:
            now = end
            rem[running] = 0
            done.append(running + 1)
            total_wait += now - arrive[running] - need[running]  # viz: finish
            running = -1
        else:
            t = arrive[order[nxt]]
            rem[running] -= t - now
            now = t
            while nxt < n and arrive[order[nxt]] == now:
                j = order[nxt]
                heapq.heappush(heap, (-urg[j], arrive[j], j))
                nxt += 1
            if heap[0] < (-urg[running], arrive[running], running):
                heapq.heappush(heap, (-urg[running], arrive[running], running))
                pauses += 1  # viz: pause
                running = -1
    return done, total_wait, pauses


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        arrive, need, urg = [0] * n, [0] * n, [0] * n
        for j in range(n):
            arrive[j], need[j], urg[j] = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
            pos += 3
        done, wait, pauses = run_desk(arrive, need, urg)
        out.append(" ".join(map(str, done)))
        out.append(f"{wait} {pauses}")
    sys.stdout.write("\n".join(out) + "\n")


main()
