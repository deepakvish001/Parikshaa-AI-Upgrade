import sys


def meet_minutes(n, nxt, queries):
    # nxt[i] is who member i forwards to, i = 1..n. Return one answer per (a, b).
    up = [nxt]
    for k in range(1, 17):
        last = up[-1]
        up.append([last[x] for x in last])
    answers = []
    for a, b in queries:
        t = 0
        if a != b:
            for k in range(16, -1, -1):
                if up[k][a] != up[k][b]:
                    a, b, t = up[k][a], up[k][b], t + (1 << k)  # viz: jump
            t = t + 1 if nxt[a] == nxt[b] else -1
        answers.append(t)  # viz: done
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:n + 2]]
    rest = [int(x) for x in data[n + 2:]]
    queries = list(zip(rest[0::2], rest[1::2]))
    print(*meet_minutes(n, nxt, queries), sep="\n")


main()
