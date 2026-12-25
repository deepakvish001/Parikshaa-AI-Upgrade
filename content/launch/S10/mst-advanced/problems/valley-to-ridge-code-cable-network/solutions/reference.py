import sys


def xor_cable(p, q, x, y):
    # Return the smallest total cost of valley to ridge cables that connect all huts.
    def build(codes):
        # nodes are made children first; bit -1 is a leaf
        bit, left, right, members = [], [], [], []
        order = sorted(range(len(codes)), key=codes.__getitem__)
        sorted_codes = [codes[i] for i in order]

        def node(lo, hi):
            differ = sorted_codes[lo] ^ sorted_codes[hi - 1]
            if differ:
                k = differ.bit_length() - 1
                cut = bisect_left(sorted_codes, (sorted_codes[lo] >> k | 1) << k, lo, hi)
                pair = node(lo, cut), node(cut, hi)
                bit.append(k)
                left.append(pair[0])
                right.append(pair[1])
                members.append(None)
            else:
                bit.append(-1)
                left.append(sorted_codes[lo])
                right.append(0)
                members.append(order[lo:hi])
            return len(bit) - 1

        node(0, len(codes))
        return bit, left, right, members

    sides = [build(x), build(y)]
    parent = list(range(p + q))

    def find(t):
        while parent[t] != t:
            parent[t] = parent[parent[t]]
            t = parent[t]
        return t

    total, groups = 0, p + q
    inf = 10**18
    while groups > 1:
        comp = [find(t) for t in range(p + q)]
        best = [inf] * (p + q)
        mate = [0] * (p + q)
        for side in range(2):
            other = 1 - side
            bit, left, right, members = sides[other]
            base = p if other else 0
            mine = 0 if side == 0 else p
            mark, first, second = [], [], []
            for v in range(len(bit)):
                if bit[v] < 0:
                    huts = [base + i for i in members[v]]
                    one = huts[0]
                    two = -1
                    for h in huts:
                        if comp[h] != comp[one]:
                            two = h
                            break
                    mark.append(comp[one] if two < 0 else -1)
                    first.append(one)
                    second.append(two)
                else:
                    a, b = mark[left[v]], mark[right[v]]
                    mark.append(a if a == b else -1)
                    first.append(0)
                    second.append(0)
            root = len(bit) - 1
            for i, code in enumerate(x if side == 0 else y):
                g = comp[mine + i]
                if mark[root] == g:
                    continue
                v = root
                while bit[v] >= 0:
                    if code >> bit[v] & 1:
                        near, far = right[v], left[v]
                    else:
                        near, far = left[v], right[v]
                    v = far if mark[near] == g else near
                cost = code ^ left[v]
                if cost < best[g]:
                    best[g] = cost
                    mate[g] = first[v] if comp[first[v]] != g else second[v]
        for g in range(p + q):
            if best[g] < inf:
                a, b = find(g), find(mate[g])
                if a != b:
                    parent[a] = b
                    total += best[g]  # viz: join
                    groups -= 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    print(xor_cable(p, q, data[2:2 + p], data[2 + p:2 + p + q]))


from bisect import bisect_left

main()
