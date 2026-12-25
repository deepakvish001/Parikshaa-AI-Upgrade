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


def two_faced(s, w, limit):
    # Return the number of patterns with a calm and a stressed occurrence.
    n = len(s)
    calm = [0] * n
    total = start = 0
    for end in range(n):
        total += w[end]
        while total > limit:
            total -= w[start]
            start += 1
        calm[end] = end - start + 1  # viz: calm
    _, link, length, ends, order = build_sam(s)
    low = [n + 1] * len(link)
    high = [-1] * len(link)
    for end in range(n):
        low[ends[end]] = high[ends[end]] = calm[end]
    answer = 0
    for v in order[:0:-1]:
        up = link[v]
        if low[v] < length[v] <= high[v]:
            answer += length[v] - length[up]
        if low[v] < low[up]:
            low[up] = low[v]
        if high[v] > high[up]:
            high[up] = high[v]
    return answer


def main():
    data = sys.stdin.read().split()
    print(two_faced(data[2], [int(x) for x in data[3:]], int(data[1])))


main()
