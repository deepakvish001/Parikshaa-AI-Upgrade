import sys
import numpy as np
import heapq
from collections import deque


def fair_turns(m, client, arrive, prompt, out, u, v):
    n = len(client)
    cost = (u * prompt + v * out).tolist()
    client, arrive = client.tolist(), arrive.tolist()
    counter = [0] * m
    waits = [deque() for _ in range(m)]
    heap = []
    start = np.zeros(n, dtype=np.int64)
    now = came = 0
    for _ in range(n):
        if not heap:
            now = max(now, arrive[came])
        while came < n and arrive[came] <= now:
            who = client[came]
            if not waits[who]:
                if heap:
                    counter[who] = max(counter[who], heap[0][0])
                heapq.heappush(heap, (counter[who], who))
            waits[who].append(came)
            came += 1
        who = heapq.heappop(heap)[1]
        i = waits[who].popleft()
        start[i] = now
        now += cost[i]
        counter[who] += int(prompt[i] + out[i])
        if waits[who]:
            heapq.heappush(heap, (counter[who], who))
    return start, np.array(counter, dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, u, v = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = data[at:at + 4 * n].reshape(-1, 4)
        at += 4 * n
        start, counter = fair_turns(m, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), rows[:, 3].copy(), u, v)
        print(" ".join("%d" % x for x in start))
        print(" ".join("%d" % x for x in counter))


main()
