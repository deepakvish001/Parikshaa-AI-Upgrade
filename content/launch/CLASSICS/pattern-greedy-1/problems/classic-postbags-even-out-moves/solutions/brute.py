import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:1 + n])
    total = sum(start)
    if total % n:
        print(-1)
        return
    goal = (total // n,) * n
    seen = {start}
    layer = [start]
    moves = 0
    while goal not in seen:
        moves += 1
        nxt = []
        for state in layer:
            choices = []
            for i in range(n):
                c = [0]
                if state[i] and i:
                    c.append(-1)
                if state[i] and i + 1 < n:
                    c.append(1)
                choices.append(c)
            for pick in itertools.product(*choices):
                new = list(state)
                for i, d in enumerate(pick):
                    if d:
                        new[i] -= 1
                        new[i + d] += 1
                new = tuple(new)
                if new not in seen:
                    seen.add(new)
                    nxt.append(new)
        layer = nxt
    print(moves)


main()
