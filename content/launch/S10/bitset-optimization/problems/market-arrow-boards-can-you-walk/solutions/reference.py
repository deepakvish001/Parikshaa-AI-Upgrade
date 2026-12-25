import sys


def can_walk(n, arrows, questions):
    out = [[] for _ in range(n + 1)]
    for u, v in arrows:
        out[u].append(v)
    answer = []
    for start in range(0, len(questions), 2048):
        group = questions[start:start + 2048]
        bits = [0] * (n + 1)
        for j, (a, _) in enumerate(group):
            bits[a] |= 1 << j
        for u in range(1, n + 1):
            here = bits[u]
            if here:
                for v in out[u]:
                    bits[v] |= here  # viz: arrow
        for j, (_, b) in enumerate(group):
            answer.append("1" if bits[b] >> j & 1 else "0")
    return "".join(answer)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    split = 3 + 2 * m
    arrows = zip(data[3:split:2], data[4:split:2])
    questions = list(zip(data[split:split + 2 * q:2], data[split + 1:split + 2 * q:2]))
    print(can_walk(n, arrows, questions))


main()
