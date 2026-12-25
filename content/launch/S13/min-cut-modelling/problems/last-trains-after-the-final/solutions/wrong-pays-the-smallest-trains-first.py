import sys


def most_passengers(m, seats, groups):
    # seats[1..m]; groups: list of (a, d, w). Return the largest number of people.
    here = [[] for _ in range(m + 1)]
    for a, d, w in groups:
        here[a].append((d, w))
    if m <= 60:
        order = sorted(range(1, m + 1), key=lambda j: seats[j])
        answer = None
        for cut in range(m + 1):
            unpaid = sorted(order[cut:])
            total = sum(seats[j] for j in order[:cut])
            for a, d, w in groups:
                total += min(d, w * sum(1 for j in unpaid if j >= a))
            answer = total if answer is None else min(answer, total)
        return answer
    best = [0]
    for j in range(m, 0, -1):
        s = seats[j]
        size = m - j + 1
        nxt = [best[0] + s]
        nxt += [x + s if x + s < y else y for x, y in zip(best[1:], best)]
        nxt.append(best[-1])
        if here[j]:
            # step[k] is by how much the growth of the sum changes at k
            step = [0] * (size + 3)
            for d, w in here[j]:
                step[1] += w
                full = d // w
                if full < size:
                    step[full + 1] += d - full * w - w
                    step[full + 2] -= d - full * w
            grow = total = 0
            for k in range(1, size + 1):
                grow += step[k]
                total += grow
                nxt[k] += total
        best = nxt  # viz: train
    return min(best)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    seats = [0] + data[2:2 + m]
    rest = data[2 + m:]
    groups = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print(most_passengers(m, seats, groups))


main()
