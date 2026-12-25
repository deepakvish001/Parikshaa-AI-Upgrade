import sys


def most_boxes(w, growers, markets, changes):
    # changes holds (t, x) as in the input, x from 1. Return the q + 1 answers.
    n = len(growers)
    boxes, takes = growers[:], markets[:]
    upto = [0] * (10**5 + 2)  # upto[v]: how many growers have at most v boxes
    for r in boxes:
        upto[r] += 1
    for v in range(1, len(upto)):
        upto[v] += upto[v - 1]
    size = 1
    while size < n + 1:
        size *= 2
    # The bound for i is base plus step[0..i].
    step = [0] * (2 * size)
    low = [0] * (2 * size)
    base = sum(boxes)
    full = [0] * (n + 2)
    for c in takes:
        if c // w >= n:
            full[n] += 1
        else:
            full[c // w] += 1
            step[size + c // w + 1] += c % w
    for i in range(n - 1, 0, -1):
        full[i] += full[i + 1]
    for i, r in enumerate(sorted(boxes, reverse=True)):
        step[size + i + 1] += full[i + 1] * w - r
    low[size:] = step[size:]
    for x in range(size - 1, 0, -1):
        step[x] = step[2 * x] + step[2 * x + 1]
        low[x] = min(low[2 * x], step[2 * x] + low[2 * x + 1])
    answers = [base + low[1]]
    for t, x in changes:
        x -= 1
        if t == 1:
            v = boxes[x]
            place = n - upto[v] + 1  # the last of the equal ones, counted from the largest
            upto[v] -= 1
            boxes[x] = v + 1
            base += 1
            more = -1
        elif t == 2:
            v = boxes[x]
            place = n - upto[v - 1]
            upto[v - 1] += 1
            boxes[x] = v - 1
            base -= 1
            more = 1
        elif t == 3:
            place = (takes[x] + w - 1) // w + 1
            takes[x] += 1
            more = 1
        else:
            place = (takes[x] + w - 1) // w
            takes[x] -= 1
            more = -1
        if place <= n:
            y = size + place
            step[y] += more
            low[y] += more
            y //= 2
            while y:
                a = 2 * y
                step[y] = step[a] + step[a + 1]
                u, z = low[a], step[a] + low[a + 1]
                low[y] = u if u < z else z
                y //= 2
        answers.append(base + low[1])  # viz: change
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q, w = data[:4]
    at = 4 + n + m
    changes = list(zip(data[at::2], data[at + 1::2]))
    print("\n".join(map(str, most_boxes(w, data[4:4 + n], data[4 + n:at], changes))))


main()
