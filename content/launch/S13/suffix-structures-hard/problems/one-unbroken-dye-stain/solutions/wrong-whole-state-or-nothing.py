import sys


def build_sam(s):
    # State 0 is the empty pattern. ends[i] is the state of the prefix ending at i; order lists states by length.
    nxt, link, length, ends = [{}], [-1], [0], []
    last = 0
    for ch in s:
        cur = len(nxt)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = cur + 1
                nxt.append(nxt[q].copy())
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        ends.append(cur)
        last = cur
    order = sorted(range(len(nxt)), key=length.__getitem__)
    return nxt, link, length, ends, order


from heapq import heapify, heappop, heappush


def one_stain(s):
    # Return the number of different tidy patterns.
    n = len(s)
    _, link, length, ends, order = build_sam(s)
    m = len(link)
    weight = [0] * m
    first, last = [n] * m, [-1] * m  # the first and the last end of each state
    for i, v in enumerate(ends):
        weight[v] = 1
        first[v] = last[v] = i
    free = weight[:]  # the next free place in the part of each state
    for v in order[:0:-1]:
        up = link[v]
        weight[up] += weight[v]
        if first[v] < first[up]:
            first[up] = first[v]
        if last[v] > last[up]:
            last[up] = last[v]
    start, heavy = [0] * m, [0] * m
    for v in order[1:]:
        up = link[v]
        start[v] = free[up]
        free[up] += weight[v]
        free[v] += start[v]
        if not heavy[up] or weight[v] > weight[heavy[up]]:
            heavy[up] = v
    line = [0] * n  # ends of the places, every subtree is one part of this list
    for i, v in enumerate(ends):
        line[start[v]] = i
    before, after = [-1] * n, [-1] * n
    answer = 0
    for top in order[1:]:
        if link[top] and heavy[link[top]] == top:
            continue
        if weight[top] == 1:
            answer += length[top] - length[link[top]]
            continue
        heap, linked, v = [], False, top
        while v:
            span, many = last[v] - first[v], weight[v] - 1
            if not linked and span <= many * length[v]:
                linked = True
                places = sorted(line[start[v]:start[v] + weight[v]])
                useful = length[link[v]] + 1  # gaps up to this size never matter below
                for a, b in zip(places, places[1:]):
                    after[a], before[b] = b, a
                    if b - a > useful:
                        heap.append(-((b - a) * n + a))
                before[places[0]] = after[places[-1]] = -1
                heapify(heap)
            if linked:
                while heap:
                    gap, a = divmod(-heap[0], n)
                    if after[a] - a == gap:
                        break
                    heappop(heap)
                gap = after[a] - a if heap else 0
            else:
                gap = (span - 1) // many + 1  # the average gap is already longer than the pattern
            shortest = max(length[link[v]] + 1, gap)
            if gap <= length[v]:
                answer += length[v] - length[link[v]]
            low, down = start[v], heavy[v]
            if linked and down:
                left, right = start[down], start[down] + weight[down]
                for p in line[low:left] + line[right:low + weight[v]]:
                    a, b = before[p], after[p]
                    after[p] = -1
                    if a >= 0:
                        after[a] = b
                        if b >= 0 and b - a > length[v] + 1:
                            heappush(heap, -((b - a) * n + a))
                    if b >= 0:
                        before[b] = a
            v = down
    return answer


def main():
    data = sys.stdin.read().split()
    print(one_stain(data[1]))


main()
