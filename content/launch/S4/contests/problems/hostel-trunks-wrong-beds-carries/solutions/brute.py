import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(data[1:])
    owners = set(x for x in start if x)
    goal = tuple(i + 1 if i + 1 in owners else 0 for i in range(n))
    seen = {start}
    layer = [start]
    steps = 0
    while goal not in seen:
        steps += 1
        nxt = []
        for state in layer:
            for i in range(n):
                if state[i] == 0:
                    continue
                for j in range(n):
                    if state[j] != 0:
                        continue
                    new = list(state)
                    new[j], new[i] = new[i], 0
                    new = tuple(new)
                    if new not in seen:
                        seen.add(new)
                        nxt.append(new)
        layer = nxt
    print(steps)


main()
