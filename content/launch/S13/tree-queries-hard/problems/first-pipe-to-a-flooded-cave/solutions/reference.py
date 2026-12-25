import sys
from heapq import heappop, heappush


def first_pumping(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is {1, v, a, r}, {2, v}, {3, v} or {4, v}.
    # Return the answers in order.
    centres, away = [], []  # level by level: the centre of the piece in which a cave lies, and how far it is
    depth, span, cut = [0] * (n + 1), [0] * (n + 1), [False] * (n + 1)
    cut[0] = True
    live = list(range(1, n + 1))
    while live:
        under, head, mid = [1] * (n + 1), [0] * (n + 1), [0] * (n + 1)
        for v in reversed(live):
            if not cut[p[v]]:
                under[p[v]] += under[v]
        for v in live:
            head[v] = h = v if cut[p[v]] else head[p[v]]
            if 2 * under[v] >= under[h]:
                mid[h] = v  # the last one is the centre
        centre, far = [0] * (n + 1), [-1] * (n + 1)
        for v in live:
            if head[v] == v:
                x, d = mid[v], 0
                while x != v:
                    far[x] = d
                    x = p[x]
                    d += 1
                far[v] = d
        for v in live:
            c = centre[v] = mid[head[v]]
            if far[v] < 0:
                far[v] = far[p[v]] + 1
            if far[v] > span[c]:
                span[c] = far[v]
            depth[v] = len(centres)
        centres.append(centre)
        away.append(far)
        for v in live:
            if centre[v] == v:
                cut[v] = True
        live = [v for v in live if not cut[v]]
    base, width, cells = [0] * (n + 1), [1] * (n + 1), 0
    for c in range(1, n + 1):
        while width[c] <= span[c]:
            width[c] *= 2
        base[c] = cells
        cells += 2 * width[c]
    none = 1050000000
    # of a block: the distance of its nearest flooded cave, the cost of its quickest crew, its best pair
    wet, crew, best = [none] * cells, [none] * cells, [2 * none] * cells
    count, heaps = [0] * cells, {}
    round_up = 1
    while round_up <= n:
        round_up *= 2
    crown = [2 * none] * (2 * round_up)  # the best pair over all centres
    gone = [False] * len(ops)

    def refresh(c, y):
        # something changed at the distance y from the centre c
        b, x = base[c], width[c] + y
        cell = b + x
        heap = heaps.get(cell)
        while heap and gone[heap[0][1]]:
            heappop(heap)
        wet[cell] = y if count[cell] else none
        crew[cell] = heap[0][0] if heap else none
        best[cell] = wet[cell] + crew[cell]
        x >>= 1
        while x:
            one = b + 2 * x
            two = one + 1
            w = wet[one] if wet[one] < wet[two] else wet[two]
            g = crew[one] if crew[one] < crew[two] else crew[two]
            k = wet[one] + crew[two]
            if best[one] < k:
                k = best[one]
            if best[two] < k:
                k = best[two]
            cell = b + x
            if wet[cell] == w and crew[cell] == g and best[cell] == k:
                return
            wet[cell], crew[cell], best[cell] = w, g, k
            x >>= 1
        x = round_up + c
        crown[x] = best[b + 1]
        while x > 1:
            x >>= 1
            one, two = crown[2 * x], crown[2 * x + 1]
            k = one if one < two else two
            if crown[x] == k:
                break
            crown[x] = k

    here = [0] * (n + 1)  # the line in which the crew of a cave came
    answers = []
    for t, op in enumerate(ops):
        v = op[1]
        if op[0] < 3:
            if op[0] == 1:
                here[v] = t
            else:
                gone[here[v]] = True
            _, _, a, r = ops[here[v]]
            for level in range(depth[v] + 1):
                c, d = centres[level][v], away[level][v]
                y = r - d  # the pipe that is left at the centre
                if y < 0:
                    continue
                if y > span[c]:
                    y = span[c]
                if op[0] == 1:
                    heappush(heaps.setdefault(base[c] + width[c] + y, []), (a + d, t))
                refresh(c, y)
        else:
            for level in range(depth[v] + 1):
                c, d = centres[level][v], away[level][v]
                count[base[c] + width[c] + d] += 1 if op[0] == 3 else -1
                refresh(c, d)
        answers.append(crown[1] if crown[1] < none else -1)  # viz: line
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 2, 2, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, first_pumping(n, p, ops))))


main()
