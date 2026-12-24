import sys


def nest_ready_hour(t, rules):
    # t[i] is the time of room i + 1; rules is a list of (u, v). Return the hour or -1.
    n = len(t)
    after = [[] for _ in range(n)]
    waiting = [0] * n
    for u, v in rules:
        after[u - 1].append(v - 1)
        waiting[v - 1] += 1
    ready = [i for i in range(n) if waiting[i] == 0]
    start = [0] * n
    done = 0
    best = 0
    while ready:
        room = ready.pop()
        end = start[room] + t[room]  # viz: dig
        done += 1
        best = max(best, end)
        for v in after[room]:
            start[v] = max(start[v], end)
            waiting[v] -= 1
            if waiting[v] == 0:
                ready.append(v)
    return best if done == n else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    rules = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(m)]
    print(nest_ready_hour(t, rules))


main()
