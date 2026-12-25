import sys


def build(s):
    n = len(s)
    rank = [ord(c) for c in s]
    sa = list(range(n))
    k = 1
    while True:
        base = max(rank) + 2
        key = [r * base for r in rank]
        for i in range(n - k):
            key[i] += rank[i + k] + 1
        sa.sort(key=key.__getitem__)
        rank = [0] * n
        r = 0
        last = key[sa[0]]
        for i in sa:
            if key[i] != last:
                r += 1
                last = key[i]
            rank[i] = r
        if r == n - 1:
            break
        k *= 2
    lcp = [0] * n
    h = 0
    for i in range(n):
        p = rank[i]
        if p == 0:
            h = 0
            continue
        j = sa[p - 1]
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        lcp[p] = h
        if h:
            h -= 1
    return sa, rank, lcp


def fewest_pieces(tape, tune):
    whole = tape + "#" + tape[::-1] + "$" + tune
    begin = len(whole) - len(tune)
    sa, rank, lcp = build(whole)
    total = len(whole)
    match = [0] * len(tune)
    common = 0
    for p in range(total):
        common = min(common, lcp[p])
        if sa[p] < begin:
            common = total
        elif common > match[sa[p] - begin]:
            match[sa[p] - begin] = common
    common = 0
    for p in range(total - 1, -1, -1):
        if sa[p] < begin:
            common = total
        elif common > match[sa[p] - begin]:
            match[sa[p] - begin] = common
        common = min(common, lcp[p])
    pieces = at = 0
    while at < len(tune):
        if match[at] == 0:
            return -1
        start = at
        at += match[start]  # viz: jump
        pieces += 1
    return pieces


def main():
    data = sys.stdin.read().split()
    print(fewest_pieces(data[0], data[1]))


main()
