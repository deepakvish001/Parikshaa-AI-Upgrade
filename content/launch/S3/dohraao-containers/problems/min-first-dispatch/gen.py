# Args: seed q mode. Prints one test: q lines "add id t", "cancel id" or "send". Ids are distinct
# (1 .. 10^6), every cancel names an id that was added earlier, and -2 * 10^9 <= t <= 2 * 10^9.
# The last line is always a send.
# Modes:
#   small   - deadlines in -5 .. 5, so ties are common (the brute checks these)
#   random  - deadlines anywhere in -2 * 10^9 .. 2 * 10^9
#   extreme - deadlines within 1000 of -2 * 10^9 or 2 * 10^9 (a subtracting comparator overflows)
#   ties    - every deadline is the same, so the id decides
#   cancel  - many cancels, often of the parcel the next send would take
#   idle    - few adds and many sends, so IDLE is common
import heapq
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
ids = rng.sample(range(1, 10**6 + 1), q)
nxt = 0
added = []
heap = []
alive = set()
lines = []


def deadline():
    if mode == "small":
        return rng.randint(-5, 5)
    if mode == "extreme":
        return rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000)])
    if mode == "ties":
        return 777
    return rng.randint(-M, M)


w = {"small": (4, 2, 3), "random": (5, 1, 3), "extreme": (5, 1, 3), "ties": (4, 2, 3),
     "cancel": (5, 4, 2), "idle": (2, 1, 6)}[mode]
for k in range(q - 1):
    kind = rng.choices(["add", "cancel", "send"], w)[0]
    if kind == "cancel" and not added:
        kind = "add"
    if kind == "add":
        pid = ids[nxt]
        nxt += 1
        t = deadline()
        added.append(pid)
        alive.add(pid)
        heapq.heappush(heap, (t, pid))
        lines.append(f"add {pid} {t}")
    elif kind == "cancel":
        while heap and heap[0][1] not in alive:
            heapq.heappop(heap)
        if mode == "cancel" and heap and rng.random() < 0.6:
            pid = heap[0][1]
        else:
            pid = rng.choice(added)
        alive.discard(pid)
        lines.append(f"cancel {pid}")
    else:
        while heap and heap[0][1] not in alive:
            heapq.heappop(heap)
        if heap:
            alive.discard(heapq.heappop(heap)[1])
        lines.append("send")
lines.append("send")
print(q)
print("\n".join(lines))
