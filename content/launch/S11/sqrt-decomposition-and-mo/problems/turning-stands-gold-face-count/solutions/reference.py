import sys


T = 100000
B = 300


def gold_counts(events):
    # events: [1, p, s, d], [2, j] or [3, t]. Return the answers of type 3.
    table = [0] * (B * (B + 1) // 2 + 1)
    base = [(p, p * (p - 1) // 2) for p in range(1, B + 1)]
    step = [0] * (T + 1)
    block = [0] * (T // 512 + 1)
    stands, answers = [], []

    def change(p, s, d, by):
        if p <= B:
            first = p * (p - 1) // 2
            for c in range(first + s, first + s + d):
                table[c] += by
            return
        for start in range(s, T + 1, p):
            step[start] += by
            block[start >> 9] += by
            end = start + d
            if end <= T:
                step[end] -= by
                block[end >> 9] -= by

    for event in events:
        if event[0] == 1:
            stands.append((event[1], event[2], event[3]))
            change(event[1], event[2], event[3], 1)
        elif event[0] == 2:
            p, s, d = stands[event[1] - 1]
            change(p, s, d, -1)
        else:
            t = event[1]
            gold = sum(block[:t >> 9]) + sum(step[t >> 9 << 9:t + 1])
            gold += sum([table[first + t % p] for p, first in base])
            answers.append(gold)  # viz: ask
    return answers


def main():
    lines = sys.stdin.read().split("\n")
    e = int(lines[0])
    events = [list(map(int, lines[i].split())) for i in range(1, e + 1)]
    print(*gold_counts(events), sep="\n")


main()
