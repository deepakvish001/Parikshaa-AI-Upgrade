import sys


def exit_times(gaps, events):
    # gaps: string of n digits. events: tuples (1, l, r), (2, l, r, v) or (3, l, r). Return the answers.
    n = len(gaps)
    size = 1
    while size < n:
        size *= 2
    length = [1] * (2 * size)
    first = [0] * (2 * size)
    last = [0] * (2 * size)
    ordered = [True] * (2 * size)   # the times of the block never go down
    total = [0] * (2 * size)
    put = [-1] * (2 * size)         # waiting for the children: one time for all, then an addition
    more = [0] * (2 * size)

    def assign(x, v):
        first[x] = last[x] = put[x] = v
        total[x] = v * length[x]
        ordered[x] = True
        more[x] = 0

    def add(x, v):
        first[x] += v
        last[x] += v
        total[x] += v * length[x]
        more[x] += v

    def push(x):
        if put[x] >= 0:
            assign(2 * x, put[x])
            assign(2 * x + 1, put[x])
            put[x] = -1
        if more[x]:
            add(2 * x, more[x])
            add(2 * x + 1, more[x])
            more[x] = 0

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        first[x] = first[a]
        last[x] = last[b]
        total[x] = total[a] + total[b]
        ordered[x] = ordered[a] and ordered[b] and last[a] <= first[b]

    def follow(x, lo, hi, l, r, slow):
        # slow: the latest time before this block. Returns the latest time after it.
        if l <= lo and hi <= r and ordered[x]:
            if slow <= first[x]:
                return last[x]
            if slow >= last[x]:
                assign(x, slow)
                return slow
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            slow = follow(2 * x, lo, mid, l, r, slow)
        if r > mid:
            slow = follow(2 * x + 1, mid + 1, hi, l, r, slow)
        pull(x)
        return slow

    def delay(x, lo, hi, l, r, v):
        if l <= lo and hi <= r:
            add(x, v)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            delay(2 * x, lo, mid, l, r, v)
        if r > mid:
            delay(2 * x + 1, mid + 1, hi, l, r, v)
        pull(x)

    def ask(x, lo, hi, l, r):
        if l <= lo and hi <= r:
            return total[x]
        push(x)
        mid = (lo + hi) // 2
        answer = 0
        if l <= mid:
            answer = ask(2 * x, lo, mid, l, r)
        if r > mid:
            answer += ask(2 * x + 1, mid + 1, hi, l, r)
        return answer

    now = 0
    for i in range(size):
        if i < n:
            now += int(gaps[i])
        first[size + i] = last[size + i] = total[size + i] = now
    for x in range(size - 1, 0, -1):
        length[x] = 2 * length[2 * x]
        pull(x)
    out = []
    for event in events:
        l, r = event[1], event[2]  # viz: event
        if event[0] == 1:
            follow(1, 1, size, l, r, -1)
        elif event[0] == 2:
            delay(1, 1, size, l, r, event[3])
        else:
            out.append(ask(1, 1, size, l, r))
    return out


def main():
    data = sys.stdin.read().split()
    q, gaps = int(data[1]), data[2]
    at = 3
    events = []
    for _ in range(q):
        size = 4 if data[at] == "2" else 3
        events.append(tuple(map(int, data[at:at + size])))
        at += size
    print("\n".join(map(str, exit_times(gaps, events))))


main()
