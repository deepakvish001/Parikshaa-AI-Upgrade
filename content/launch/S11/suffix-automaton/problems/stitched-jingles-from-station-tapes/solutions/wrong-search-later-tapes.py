import sys


MOD = 1000000007


def build(s):
    nxt, link, length = [{}], [-1], [0]
    last = 0
    for ch in s:
        cur = len(length)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[p] + 1 == length[q]:
                link[cur] = q
            else:
                clone = len(length)
                nxt.append(dict(nxt[q]))
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = clone
                link[cur] = clone
        last = cur
    return nxt, length


def count_jingles(tapes):
    jump = dict.fromkeys("abcdefghijklmnopqrstuvwxyz", 0)
    total = 0
    later = []
    for tape in reversed(tapes):
        nxt, length = build(tape)
        for ch in jump:
            jump[ch] = 0
            for seen in reversed(later):
                if ch in seen:
                    jump[ch] = seen[ch]
                    break
        total = sum(jump.values())
        ways = [0] * len(length)
        for v in sorted(range(len(length)), key=length.__getitem__, reverse=True):
            here = 1 + total
            for ch, w in nxt[v].items():
                here += ways[w] - jump[ch]
            ways[v] = here % MOD
        for ch, w in nxt[0].items():
            total += ways[w] - jump[ch]
            jump[ch] = ways[w]
        later.append({ch: ways[w] for ch, w in nxt[0].items()})
    return total % MOD


def main():
    data = sys.stdin.read().split()
    print(count_jingles(data[1:]))


main()
