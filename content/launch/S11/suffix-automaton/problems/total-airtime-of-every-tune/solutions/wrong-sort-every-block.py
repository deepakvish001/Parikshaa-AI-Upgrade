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
            big = sorted(big + small)
        low = high
        longest = length[v]
        own = ends[v]
        for a, b in zip(own, own[1:]):
            total += pair(b - a, low, longest)
        ends[p] = big
    return total


def main():
    print(total_airtime(sys.stdin.read().split()[0]))


from bisect import bisect_left

main()
