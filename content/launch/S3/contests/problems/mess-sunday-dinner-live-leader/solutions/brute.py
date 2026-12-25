import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, q = data[:3]
    vote = {}
    events = []
    for i in range(q):
        student, wanted = data[3 + 2 * i], data[4 + 2 * i]
        old = vote.get(student, 0)
        if old != wanted:
            if old:
                events.append((old, -1))
            if wanted:
                events.append((wanted, 1))
            vote[student] = wanted
        count, last = {}, {}
        for when, (dish, step) in enumerate(events):
            count[dish] = count.get(dish, 0) + step
            last[dish] = when
        live = [(-c, last[x], x) for x, c in count.items() if c > 0]
        print(min(live)[2] if live else 0)


main()
