import sys


def slow_minutes(n, events):
    # events: tuples (1, t, l, r), (2, t, k) or (3, t, l, r). Return the list of answers.
    size = 1
    while size < n:
        size *= 2
    low = [0] * (2 * size)      # the smallest barrier count of the block
    at_low = [0] * (2 * size)   # how many sections have it
    above = [0] * (2 * size)    # how many sections have one more
    slow = [0] * (2 * size)
    add = [0] * (2 * size)
    time_low = [0] * (2 * size)
    time_above = [0] * (2 * size)
    for i in range(size):
        if i < n:
            at_low[size + i] = 1
        else:
            low[size + i] = 10**9
    for x in range(size - 1, 0, -1):
        low[x] = min(low[2 * x], low[2 * x + 1])
        at_low[x] = at_low[2 * x] + at_low[2 * x + 1]

    def apply(x, a, b, change):
        slow[x] += a * at_low[x] + b * above[x]
        time_low[x] += a
        time_above[x] += b
        low[x] += change
        add[x] += change

    def push(x):
        a, b, change = time_low[x], time_above[x], add[x]
        if a or b or change:
            left, right = low[2 * x], low[2 * x + 1]
            least = left if left < right else right
            for child, shift in ((2 * x, left - least), (2 * x + 1, right - least)):
                if shift == 0:
                    apply(child, a, b, change)
                elif shift == 1:
                    apply(child, b, 0, change)
                else:
                    apply(child, 0, 0, change)
            time_low[x] = time_above[x] = add[x] = 0

    def update(x, lo, hi, l, r, change):
        if l <= lo and hi <= r:
            low[x] += change
            add[x] += change
            return
        push(x)
        mid = (lo + hi) // 2
        a, b = 2 * x, 2 * x + 1
        if l <= mid:
            update(a, lo, mid, l, r, change)
        if r > mid:
            update(b, mid + 1, hi, l, r, change)
        if low[a] > low[b]:
            a, b = b, a
        gap = low[b] - low[a]
        low[x] = low[a]
        at_low[x] = at_low[a] + (at_low[b] if gap == 0 else 0)
        above[x] = above[a] + (above[b] if gap == 0 else at_low[b] if gap == 1 else 0)

    def ask(x, lo, hi, l, r):
        if l <= lo and hi <= r:
            return slow[x]
        push(x)
        mid = (lo + hi) // 2
        answer = 0
        if l <= mid:
            answer = ask(2 * x, lo, mid, l, r)
        if r > mid:
            answer += ask(2 * x + 1, mid + 1, hi, l, r)
        return answer

    clock = 0
    out = []
    for event in events:
        passed = event[1] - clock  # viz: event
        clock = event[1]
        if low[1] == 1:
            apply(1, passed, 0, 0)
        elif low[1] == 0:
            apply(1, 0, passed, 0)
        if event[0] == 1:
            update(1, 1, size, event[2], event[3], 1)
        elif event[0] == 2:
            team = events[event[2] - 1]
            update(1, 1, size, team[2], team[3], -1)
        else:
            out.append(ask(1, 1, size, event[2], event[3]))
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    at = 2
    events = []
    for _ in range(q):
        size = 3 if data[at] == 2 else 4
        events.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, slow_minutes(n, events))))


main()
