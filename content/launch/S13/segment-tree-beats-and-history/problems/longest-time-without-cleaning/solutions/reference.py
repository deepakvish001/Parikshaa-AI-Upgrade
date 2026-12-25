import sys


def dry_spells(old, events):
    # old: string of n digits. events: tuples (1, t, l, r) or (2, t, l, r). Return the answers.
    n = len(old)
    size = 1
    while size < n:
        size *= 2
    never = 10 ** 18
    # the sum of a block at minute now = grow * now + fixed, until minute wake
    grow = [0] * (2 * size)
    fixed = [0] * (2 * size)
    wake = [never] * (2 * size)
    # a block with one common last cleaning: the smallest record, its count, is it growing now,
    # the second smallest record, the sum of the records above the smallest
    last = [0] * (2 * size)         # -1: the last cleanings differ
    small = [never] * (2 * size)
    many = [0] * (2 * size)
    live = [False] * (2 * size)
    second = [never] * (2 * size)
    above = [0] * (2 * size)

    def fix(x):
        if live[x]:
            grow[x] = many[x]
            fixed[x] = above[x] - many[x] * last[x]
            wake[x] = last[x] + second[x]
        else:
            grow[x] = 0
            fixed[x] = above[x] + many[x] * small[x]
            wake[x] = last[x] + small[x]

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        if last[a] < 0 or last[a] != last[b]:
            last[x] = -1
            grow[x] = grow[a] + grow[b]
            fixed[x] = fixed[a] + fixed[b]
            wake[x] = wake[a] if wake[a] < wake[b] else wake[b]
            return
        last[x] = last[a]
        p = -1 if live[a] else small[a]
        q = -1 if live[b] else small[b]
        if p > q:
            a, b, p, q = b, a, q, p
        small[x] = small[a]
        live[x] = live[a]
        many[x] = many[a]
        above[x] = above[a] + above[b]
        second[x] = second[a]
        if p == q:
            many[x] += many[b]
            q = second[b]
        elif many[b]:
            above[x] += many[b] * q
        if q < second[x]:
            second[x] = q
        fix(x)

    def push(x):
        if last[x] < 0:
            return
        a, b = 2 * x, 2 * x + 1
        p = -1 if live[a] else small[a]
        q = -1 if live[b] else small[b]
        if p <= q:
            small[a] = small[x]
            live[a] = live[x]
        if q <= p:
            small[b] = small[x]
            live[b] = live[x]
        last[a] = last[b] = last[x]
        fix(a)
        fix(b)

    def advance(x, now):
        if last[x] >= 0 and last[x] + second[x] > now:
            live[x] = True
            fix(x)
            return
        push(x)
        if wake[2 * x] <= now:
            advance(2 * x, now)
        if wake[2 * x + 1] <= now:
            advance(2 * x + 1, now)
        pull(x)

    def clean(x, lo, hi, l, r, now):
        if l <= lo and hi <= r and last[x] >= 0:
            if live[x]:
                live[x] = False
                small[x] = now - last[x]
            last[x] = now
            fix(x)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            clean(2 * x, lo, mid, l, r, now)
        if r > mid:
            clean(2 * x + 1, mid + 1, hi, l, r, now)
        pull(x)

    def ask(x, lo, hi, l, r, now):
        if l <= lo and hi <= r:
            return grow[x] * now + fixed[x]
        push(x)
        mid = (lo + hi) // 2
        answer = 0
        if l <= mid:
            answer = ask(2 * x, lo, mid, l, r, now)
        if r > mid:
            answer += ask(2 * x + 1, mid + 1, hi, l, r, now)
        return answer

    for i in range(n):
        small[size + i] = int(old[i])
        many[size + i] = 1
    for x in range(size, 2 * size):
        if many[x]:
            fix(x)
    for x in range(size - 1, 0, -1):
        pull(x)
    out = []
    for event in events:
        kind, now, l, r = event  # viz: event
        if wake[1] <= now:
            advance(1, now)
        if kind == 1:
            clean(1, 1, size, l, r, now)
        else:
            out.append(ask(1, 1, size, l, r, now))
    return out


def main():
    data = sys.stdin.read().split()
    q, old = int(data[1]), data[2]
    numbers = list(map(int, data[3:]))
    events = [tuple(numbers[4 * j:4 * j + 4]) for j in range(q)]
    print("\n".join(map(str, dry_spells(old, events))))


main()
