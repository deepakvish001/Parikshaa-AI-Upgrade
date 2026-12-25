import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    t, n, k = int(data[0]), int(data[1]), int(data[2])
    jobs = [(data[3 + 2 * i], int(data[4 + 2 * i])) for i in range(n)]
    tries = [0] * n
    queue = deque(range(k))
    order, total, failed = [], 0, 0
    while queue:
        i = queue.popleft()
        tries[i] += 1
        order.append(i + 1)
        kind, value = jobs[i]
        if kind == "broken" or (kind == "flaky" and tries[i] == 1):
            if tries[i] == 1:
                queue.append(i)
            else:
                failed += 1
        else:
            total += value
    print("accepted", k, "refused", n - k)
    print(" ".join(["tries"] + [str(x) for x in tries]))
    print("sum", total)
    print("failed", failed)
    print("follow-ups 0")
    print("threads", t, "alive 0")
    if t == 1:
        print(" ".join(["order"] + [str(x) for x in order]))
    print("idle crew closed")


main()
