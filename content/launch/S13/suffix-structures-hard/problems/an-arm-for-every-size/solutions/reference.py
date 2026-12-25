import sys


def longest_pieces(s, t):
    # reach[i]: length of the longest piece of s that fits at position i of t.
    # Both strings are read backwards, so a piece that starts at i ends there.
    nxt = [{}]
    link = [-1]
    length = [0]
    last = 0
    for x in reversed(s):
        cur = len(nxt)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p != -1 and x not in nxt[p]:
            nxt[p][x] = cur
            p = link[p]
        if p != -1:
            q = nxt[p][x]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = len(nxt)
                nxt.append(dict(nxt[q]))
                length.append(length[p] + 1)
                link.append(link[q])
                link[q] = link[cur] = clone
                while p != -1 and nxt[p].get(x) == q:
                    nxt[p][x] = clone
                    p = link[p]
        last = cur
    reach = [0] * len(t)
    state = have = 0
    for i in range(len(t) - 1, -1, -1):
        x = t[i]
        while state and x not in nxt[state]:
            state = link[state]
            have = length[state]
        if x in nxt[state]:
            state = nxt[state][x]
            have += 1
        reach[i] = have
    return reach


def arm_plan(s, t):
    # Return a list: the smallest number of pieces for the sizes 1, 2, ..., len(t).
    m = len(t)
    reach = longest_pieces(s, t)
    if min(reach) == 0:
        return [-1] * m
    fixed = [[] for _ in range(m + 1)]  # positions by their longest piece
    for i in range(m):
        fixed[reach[i]].append(i)
    up = list(range(m + 1))  # where the short jumps lead, up[i] == i: not joined
    jumps = [0] * (m + 1)  # number of jumps from i to up[i]
    answer = []
    for size in range(1, m + 1):
        for i in fixed[size - 1]:
            up[i] = i + size - 1
            jumps[i] = 1
        at = used = 0
        while True:
            while up[at] != at:
                p = up[at]
                jumps[at] += jumps[p]
                up[at] = up[p]
                used += jumps[at]
                at = up[at]
            if at == m:
                break
            used += 1
            at += size  # viz: jump
        answer.append(used)
    return answer


def main():
    s, t = sys.stdin.read().split()
    print(*arm_plan(s, t))


main()
