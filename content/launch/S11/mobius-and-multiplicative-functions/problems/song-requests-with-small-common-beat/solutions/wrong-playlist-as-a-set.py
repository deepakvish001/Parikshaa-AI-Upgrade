import sys
from bisect import bisect_right


def mix_counts(events):
    top = 1 + max(e[1] for e in events)
    mu = [0] * top
    mu[1] = 1
    divisors = [[] for _ in range(top)]
    for d in range(1, top):
        for x in range(2 * d, top, d):
            mu[x] -= mu[d]
        for x in range(d, top, d):
            divisors[x].append(d)
    prefix = [None] * top
    count = [0] * top
    answers = []
    present = set()
    for event in events:
        if event[0] == 1:
            if event[1] in present:
                continue
            present.add(event[1])
        if event[0] == 2:
            present.discard(event[1])
        kind, x = event[0], event[1]
        if kind != 3:
            step = 1 if kind == 1 else -1
            for d in divisors[x]:
                count[d] += step
            continue
        k = event[2]
        total = 0
        for d in divisors[x]:
            if not count[d]:
                continue
            table = prefix[d]
            if table is None:
                table = prefix[d] = [0]
                for g in divisors[d]:
                    table.append(table[-1] + mu[d // g])
            total += count[d] * table[bisect_right(divisors[d], k)]  # viz: weigh
        answers.append(total)  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    events = []
    at = 1
    for _ in range(data[0]):
        size = 3 if data[at] == 3 else 2
        events.append(data[at:at + size])
        at += size
    print(*mix_counts(events), sep="\n")


main()
