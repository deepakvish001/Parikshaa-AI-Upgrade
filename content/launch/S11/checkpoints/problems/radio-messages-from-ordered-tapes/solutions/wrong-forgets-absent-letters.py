import sys


def count_messages(tapes):
    # tapes is a list of strings, in order. Return the number of different messages modulo 1000000007.
    mod = 1000000007
    first = [0] * 26
    total = 0
    for tape in reversed(tapes):
        link = [-1]
        length = [0]
        go = [{}]
        last = 0
        for ch in tape:
            c = ord(ch) - 97
            cur = len(go)
            go.append({})
            length.append(length[last] + 1)
            link.append(0)
            p = last
            while p >= 0 and c not in go[p]:
                go[p][c] = cur
                p = link[p]
            if p >= 0:
                q = go[p][c]
                if length[q] == length[p] + 1:
                    link[cur] = q
                else:
                    clone = len(go)
                    go.append(dict(go[q]))
                    length.append(length[p] + 1)
                    link.append(link[q])
                    while p >= 0 and go[p].get(c) == q:
                        go[p][c] = clone
                        p = link[p]
                    link[q] = clone
                    link[cur] = clone
            last = cur
        bucket = [[] for _ in range(len(tape) + 1)]
        for v in range(len(go)):
            bucket[length[v]].append(v)
        ways = [0] * len(go)
        for size in range(len(tape), -1, -1):
            for v in bucket[size]:
                value = 1 + total
                for c, u in go[v].items():
                    value += ways[u] - first[c]
                ways[v] = value % mod  # viz: state
        first = [0] * 26
        for c, u in go[0].items():
            first[c] = ways[u]
        total = sum(first) % mod
    return (total + 1) % mod


def main():
    data = sys.stdin.read().split()
    print(count_messages(data[1:1 + int(data[0])]))


main()
