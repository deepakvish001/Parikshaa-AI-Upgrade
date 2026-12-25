import sys


def missing_beads(k, s):
    # Return a list: the number of beads after 1, 2, ..., n layers.
    nxt = [{}]  # state 0 is the empty string
    link = [-1]
    length = [0]
    kids = [0]  # how many states link to this one
    total = k
    last = 0
    out = []
    for x in s:
        cur = len(nxt)
        nxt.append({})
        link.append(0)
        length.append(length[last] + 1)
        kids.append(0)
        p = last
        while p != -1 and x not in nxt[p]:
            nxt[p][x] = cur
            total += kids[p] * (length[p] + 2)
            if p:
                total -= length[link[p]] + 2
            else:
                total -= 1
            p = link[p]
        up = 0
        if p != -1:
            up = nxt[p][x]
            if length[up] != length[p] + 1:
                q = up
                up = len(nxt)
                nxt.append(dict(nxt[q]))
                link.append(link[q])
                length.append(length[p] + 1)
                kids.append(1)
                link[q] = up
                while p != -1 and nxt[p].get(x) == q:
                    nxt[p][x] = up
                    p = link[p]
        link[cur] = up
        kids[up] += 1
        total += len(nxt[up]) * (length[up] + 2)
        last = cur
        out.append(total)  # viz: layer
    return out


def main():
    data = sys.stdin.read().split()
    print("\n".join(map(str, missing_beads(int(data[1]), data[2]))))


main()
