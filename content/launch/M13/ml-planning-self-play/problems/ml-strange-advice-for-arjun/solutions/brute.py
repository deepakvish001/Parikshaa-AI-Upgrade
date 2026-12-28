import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, plays, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        parent, who, result = [[int(x) for x in data[at + k * n:at + (k + 1) * n]] for k in range(3)]
        at += 3 * n
        diary = []

        def through(i):
            return [end for path, end in diary if i in path]

        for _ in range(plays):
            path = [0]
            while True:
                here = path[-1]
                below = [j for j in range(n) if parent[j] == here]
                if not below:
                    break
                new = [j for j in below if not through(j)]
                if new:
                    path.append(new[0])
                    break
                total = len(through(here))
                value = {}
                for j in below:
                    ends = through(j)
                    wins = sum(1 for e in ends if e == (1 if who[here] == 0 else -1))
                    losses = sum(1 for e in ends if e == (-1 if who[here] == 0 else 1))
                    value[j] = (wins - losses) / len(ends) + c * math.sqrt(math.log(total) / len(ends))
                top = max(value.values())
                path.append(min(j for j in below if value[j] >= top - 1e-9))
            diary.append((path, result[path[-1]]))
        roots = [j for j in range(n) if parent[j] == 0]
        visits = [len(through(j)) for j in roots]
        ends = [e if who[0] == 0 else -e for _, e in diary]
        print(" ".join(map(str, visits)))
        print("%d %.6f" % (roots[visits.index(max(visits))], sum(ends) / plays))


main()
