import sys


def boot_time(n, t, before, after):
    # t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
    follows = [[] for _ in range(n + 1)]
    waits = [0] * (n + 1)
    for a, b in zip(before, after):
        follows[a].append(b)
        waits[b] += 1
    begin = [0] * (n + 1)
    ready = [s for s in range(1, n + 1) if waits[s] == 0]
    last = 0
    for s in ready:
        finish = begin[s] + t[s]
        last = max(last, finish)  # viz: done
        for b in follows[s]:
            begin[b] = max(begin[b], finish)
            waits[b] -= 1
            if waits[b] == 0:
                ready.append(b)
    if len(ready) < n:
        return -1, n - len(ready)
    return last, 0


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [0] + [int(x) for x in data[2:n + 2]]
    before = [int(data[n + 2 + 2 * i]) for i in range(m)]
    after = [int(data[n + 3 + 2 * i]) for i in range(m)]
    print(*boot_time(n, t, before, after))


main()
