import sys


def last_minutes(n, events):
    # events[i] happens at minute i + 1: (e, [a, b, c]) is a card, (0, signals) is a wish. Return a list of minutes.
    row = [0] * (n + 1)
    until = [0] * (n + 1)
    answers = []
    for now, (e, signals) in enumerate(events, 1):
        left = 0
        for s in signals:
            left |= 1 << s
        if e:
            while left:
                p = left.bit_length() - 1  # viz: card
                if until[p] < now:
                    row[p] = left
                    until[p] = e
                    break
                if until[p] < e:
                    row[p], left = left, row[p]
                    until[p], e = e, until[p]
                left ^= row[p]
            continue
        last = 10 ** 9
        while left:
            p = left.bit_length() - 1  # viz: wish
            if until[p] < now:
                last = 0
                break
            last = min(last, until[p])
            left ^= row[p]
        answers.append(last)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    at, events = 2, []
    for _ in range(q):
        if data[at] == 1:
            events.append((data[at + 1], data[at + 2:at + 5]))
            at += 5
        else:
            k = data[at + 1]
            events.append((0, data[at + 2:at + 2 + k]))
            at += 2 + k
    print("\n".join(map(str, last_minutes(n, events))))


main()
