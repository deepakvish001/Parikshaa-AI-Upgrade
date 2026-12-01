import sys


def blocks_at(p, x, k):
    # Fewest readers needed if nobody may read more than x pages: give each reader chapters
    # in order while they fit. x >= max(p), so every chapter fits on its own.
    # Stop as soon as more than k readers are needed.
    blocks, cur = 1, 0
    for v in p:
        if cur + v > x:
            blocks += 1
            if blocks > k:
                return blocks
            cur = v
        else:
            cur += v
    return blocks


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(v) for v in data[2:2 + n]]
    # Decision: can the chapters be split into at most k blocks of at most x pages? If x works, x + 1 works.
    # (At most k is enough: k <= n, so a split with fewer blocks can be cut further into exactly k.)
    # lo = max(p): the longest chapter must fit in someone's block. hi = sum(p): 1 block holds everything.
    starts, pos, cur = [], 0, 0  # the split, filled in after the search
    lo, hi = max(p), sum(p)
    ans = hi  # viz: range
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        blocks = blocks_at(p, mid, k)  # viz: mid
        if blocks <= k:
            ans = mid
            hi = mid - 1  # viz: yes
        else:
            lo = mid + 1  # viz: no
    # The split: each reader in turn takes as many chapters as fit in ans pages,
    # but always leaves at least 1 chapter for every reader still to come.
    for j in range(k):
        start = pos
        cur = 0
        while pos < n and cur + p[pos] <= ans and n - (pos + 1) >= k - 1 - j:
            cur += p[pos]
            pos += 1
        starts.append(start + 1)  # viz: reader
    sys.stdout.write(f"{ans}\n" + " ".join(map(str, starts)) + "\n")


main()
