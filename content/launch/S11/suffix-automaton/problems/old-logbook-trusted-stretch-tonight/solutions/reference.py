import sys


def longest_trusted(s, t, k, queries):
    nx, link, length, cnt = [{}], [-1], [0], [0]
    last = 0
    for c in s:
        cur = len(nx)
        nx.append({})
        link.append(0)
        length.append(length[last] + 1)
        cnt.append(1)
        p = last
        while p >= 0 and c not in nx[p]:
            nx[p][c] = cur
            p = link[p]
        if p >= 0:
            q = nx[p][c]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = len(nx)
                nx.append(dict(nx[q]))
                link.append(link[q])
                length.append(length[p] + 1)
                cnt.append(0)
                while p >= 0 and nx[p].get(c) == q:
                    nx[p][c] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur
    order = sorted(range(1, len(nx)), key=length.__getitem__)
    for v in reversed(order):
        cnt[link[v]] += cnt[v]
    good = [0] * len(nx)  # nearest state up the links that occurs k times or more
    for v in order:
        good[v] = v if cnt[v] >= k else good[link[v]]
    best, start = [], []
    state, size = 0, 0
    for i, c in enumerate(t):
        while state and c not in nx[state]:
            state = link[state]
            size = length[state]
        if c in nx[state]:
            state = nx[state][c]
            size += 1
        m = size if good[state] == state else length[good[state]]  # viz: read
        best.append(m)
        start.append(i - m + 1)
    table = [best]
    half = 1
    while 2 * half <= len(t):
        row = table[-1]
        table.append(list(map(max, row[:-half], row[half:])))
        half *= 2
    answers = []
    for l, r in queries:
        a = l - 1
        cut = bisect_left(start, a, a, r)
        answer = cut - a
        if cut < r:
            level = (r - cut).bit_length() - 1
            answer = max(answer, table[level][cut], table[level][r - (1 << level)])
        answers.append(answer)
    return answers


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    k, q = int(data[2]), int(data[3])
    it = map(int, data[4:4 + 2 * q])
    queries = list(zip(it, it))
    print("\n".join(map(str, longest_trusted(s, t, k, queries))))


from bisect import bisect_left

main()
