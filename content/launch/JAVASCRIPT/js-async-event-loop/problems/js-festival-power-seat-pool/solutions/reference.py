import sys
import heapq


def main():
    t = sys.stdin.read().split()
    n, units = int(t[0]), int(t[1])
    jobs = [(int(t[2 + 4 * i]), t[3 + 4 * i], int(t[4 + 4 * i]), int(t[5 + 4 * i])) for i in range(n)]
    free = units
    now = 0
    nxt = 0
    running = []
    out = []
    results = [""] * n
    count = 0
    while True:
        while nxt < n and jobs[nxt][0] <= free:
            size, how, d, v = jobs[nxt]
            out.append(f"start {nxt + 1} {now}")
            results[nxt] = f"{nxt + 1} ok {v}" if how == "ok" else f"{nxt + 1} fail e{v}"
            count += 1
            if how == "throw":
                heapq.heappush(running, (now, -1, count, 0))
            else:
                free -= size
                heapq.heappush(running, (now + d, 0, count, size))
            nxt += 1
        if not running:
            break
        now, _, _, size = heapq.heappop(running)
        free += size
    out.extend(results)
    out.append(f"end {now}")
    print("\n".join(out))


main()
