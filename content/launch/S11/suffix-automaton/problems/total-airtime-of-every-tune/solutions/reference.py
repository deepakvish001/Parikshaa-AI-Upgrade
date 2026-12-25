import sys


def total_airtime(s):
    nx, link, length, ends = [{}], [-1], [0], [None]
    last = 0
    for i, c in enumerate(s):
        cur = len(nx)
        nx.append({})
        link.append(0)
        length.append(i + 1)
        ends.append([i])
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
                ends.append(None)
                while p >= 0 and nx[p].get(c) == q:
                    nx[p][c] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur

    def pair(gap, low, high):  # sum of min(gap, L) for L in low+1 .. high
        mid = min(max(gap, low), high)
        return (mid * (mid + 1) - low * (low + 1)) // 2 + gap * (high - mid)

    born = [0] * len(s)  # the longest length of the pair that starts here
    total = 0
    for v in sorted(range(1, len(nx)), key=length.__getitem__, reverse=True):
        p = link[v]
        high = length[p]
        total += (length[v] * (length[v] + 1) - high * (high + 1)) // 2
        big, small = ends[p], ends[v]
        if big is None:
            big = small
        else:
            if len(big) < len(small):
                big, small = small, big
            for a, b in zip(small, small[1:]):
                total += pair(b - a, high, born[a])
            for x in small:
                i = bisect_left(big, x)
                if i > 0:
                    a = big[i - 1]
                    if i < len(big):
                        total += pair(big[i] - a, high, born[a])
                    born[a] = high
                if i < len(big):
                    born[x] = high
                big.insert(i, x)
        ends[p] = big  # viz: join
    every = ends[0]
    for a, b in zip(every, every[1:]):
        total += pair(b - a, 0, born[a])
    return total


def main():
    print(total_airtime(sys.stdin.read().split()[0]))


from bisect import bisect_left

main()
