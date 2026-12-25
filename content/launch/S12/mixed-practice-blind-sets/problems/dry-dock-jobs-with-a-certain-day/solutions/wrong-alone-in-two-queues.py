import sys


def certain_jobs(n, rules):
    # rules: list of (a, b), a before b. Return the certain jobs by day, or None if there is no order.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    order = [job for job in range(1, n + 1) if not waiting[job]]
    for job in order:
        for nxt in after[job]:
            waiting[nxt] -= 1
            if not waiting[nxt]:
                order.append(nxt)
    if len(order) < n:
        return None
    place = [0] * (n + 1)
    for i, job in enumerate(order):
        place[job] = i
    last = [-1] * n
    first = [n] * n
    for a, b in rules:
        i, j = place[a], place[b]
        if i > last[j]:
            last[j] = i
        if j < first[i]:
            first[i] = j
    low = [n] * (n + 1)
    for i in range(n - 1, -1, -1):
        low[i] = min(low[i + 1], last[i])
    before = [[] for _ in range(n + 1)]
    for a, b in rules:
        before[b].append(a)

    def alone(go, back):
        need = [len(back[j]) for j in range(n + 1)]
        queue = [j for j in range(1, n + 1) if not need[j]]
        single = set()
        for i, job in enumerate(queue):
            if len(queue) - i == 1:
                single.add(job)
            for x in go[job]:
                need[x] -= 1
                if not need[x]:
                    queue.append(x)
        return single

    both = alone(after, before) & alone(before, after)
    return [j for j in order if j in both]
    found = []
    reach = -1
    for i in range(n):
        if reach <= i and low[i + 1] >= i:  # viz: day
            found.append(order[i])
        reach = max(reach, first[i])
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    rules = list(zip(data[2::2], data[3::2]))
    found = certain_jobs(n, rules)
    if found is None:
        print(-1)
        return
    print(len(found))
    if found:
        print(*found)


main()
