import sys


def empty_minutes(people, minutes, questions):
    # minutes: tuples (l, r, v). questions: tuples (p, s, e). Return the list of answers.
    n, m = len(people), len(minutes)
    begin = [[] for _ in range(n + 2)]
    stop = [[] for _ in range(n + 2)]
    asked = [[] for _ in range(n + 2)]
    for j, (l, r, _) in enumerate(minutes):
        begin[l].append(j)
        stop[r + 1].append(j)
    for i, question in enumerate(questions):
        asked[question[0]].append(i)
    size = 1
    while size < m:
        size *= 2
    total = [0] * (2 * size)    # the sum of the block
    low = [0] * (2 * size)      # its lowest running total
    fresh = [0] * (2 * size)    # lows of the right half that are not above the lowest of the left half

    def lows(x, bar):
        # how many running totals of block x are at most bar and at most all earlier ones of the block
        found = 0
        while x < size:
            if low[x] > bar:
                return found
            x *= 2
            if low[x] > bar:
                bar -= total[x]
                x += 1
            else:
                found += fresh[x >> 1]
        return found + (low[x] <= bar)

    def put(j, v):
        x = size + j
        total[x] = low[x] = v
        x >>= 1
        while x:
            left = 2 * x
            t, w = total[left], low[left]
            total[x] = t + total[left + 1]
            other = t + low[left + 1]
            low[x] = w if w < other else other
            fresh[x] = lows(left + 1, w - t) if low[left + 1] <= w - t else 0
            x >>= 1

    for x in range(size - 1, 0, -1):
        fresh[x] = lows(2 * x + 1, 0)
    out = [0] * len(questions)
    for station in range(1, n + 1):
        for j in stop[station]:
            put(j, 0)
        for j in begin[station]:
            put(j, minutes[j][2])
        start = -people[station - 1]  # viz: station
        for i in asked[station]:
            _, s, e = questions[i]
            bar = start    # minus the queue just before the next block
            found = 0
            todo = [(1, 0, size - 1)]
            while todo:
                x, lo, hi = todo.pop()
                if hi < s - 1 or (lo >= s - 1 and hi < e):
                    if lo >= s - 1 and low[x] <= bar:
                        found += lows(x, bar)
                    bar = min(bar, low[x]) - total[x]
                elif lo < e:
                    mid = (lo + hi) // 2
                    todo.append((2 * x + 1, mid + 1, hi))
                    todo.append((2 * x, lo, mid))
            out[i] = found
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, w, d, c, h = data[:5]
    rows = data[5 + n:]
    triples = list(zip(rows[0::3], rows[1::3], rows[2::3]))
    minutes = triples[:w] * d
    questions = [(p + j, s, e) for p, s, e in triples[w:w + c] for j in range(h)]
    print("\n".join(map(str, empty_minutes(data[5:5 + n], minutes, questions))))


main()
