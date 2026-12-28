import sys


def training_days(loss, load, price, start, limit, gap):
    n = len(load)
    best = None
    for mask in range(1 << n):
        days = [d for d in range(n) if mask >> d & 1]
        if len(days) > limit:
            continue
        age, total, fine = start, 0, True
        for d in range(n):
            if mask >> d & 1:
                if age < gap:
                    fine = False
                    break
                age = 0
                total += price[d]
            total += load[d] * loss[age]
            age += 1
        if fine:
            plan = (total, len(days), days)
            if best is None or plan < best:
                best = plan
    return best[0], best[2]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, start, limit, gap = map(int, data[at:at + 4])
        at += 4
        loss = [int(x) for x in data[at:at + n + start]]
        at += n + start
        load = [int(x) for x in data[at:at + n]]
        at += n
        price = [int(x) for x in data[at:at + n]]
        at += n
        total, days = training_days(loss, load, price, start, limit, gap)
        print(*[total, len(days)] + days)


main()
