import sys
from array import array


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    best, weight, change = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
    places = sorted(set(best))
    m = len(places)
    loss = [abs(x - best[0]) * weight[0] for x in places]
    came = []
    for i in range(1, n):
        c = change[i - 1]
        row = array("H", range(m))
        for order, back in (range(1, m), -1), (range(m - 2, -1, -1), 1):
            for j in order:
                other = loss[j + back] + abs(places[j] - places[j + back]) * c
                if other < loss[j]:
                    loss[j] = other
                    row[j] = row[j + back]
        loss = [v + abs(x - best[i]) * weight[i] for v, x in zip(loss, places)]
        came.append(row)
    j = loss.index(min(loss))
    print(loss[j])
    plan = [places[j]]
    for row in reversed(came):
        j = row[j]
        plan.append(places[j])
    print(*reversed(plan))


main()
