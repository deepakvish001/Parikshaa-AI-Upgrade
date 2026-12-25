import sys


def count_messages(tapes):
    # tapes is a list of strings, in order. Return the number of different messages modulo 1000000007.
    mod = 1000000007
    answer = 1
    for tape in tapes:
        clips = 1
        for i in range(len(tape)):
            if len(tape) <= 200:
                clips += len({tape[i:j] for j in range(i + 1, len(tape) + 1)} - {tape[a:a + b] for a in range(i) for b in range(1, len(tape) - i + 1)})
        if len(tape) > 200:
            clips = len(tape) * (len(tape) + 1) // 2 + 1
        answer = answer * clips % mod
    return answer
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
        for c, u in go[0].items():
            total = (total + ways[u] - first[c]) % mod
            first[c] = ways[u]
    return (total + 1) % mod


def main():
    data = sys.stdin.read().split()
    print(count_messages(data[1:1 + int(data[0])]))


main()
