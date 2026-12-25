import sys


def fewest(row):
    goal = tuple(sorted(row))
    seen = {tuple(row)}
    front = [tuple(row)]
    steps = 0
    while goal not in seen:
        steps += 1
        nxt = []
        for state in front:
            for i in range(len(state)):
                for j in range(i + 1, len(state)):
                    s = list(state)
                    s[i], s[j] = s[j], s[i]
                    s = tuple(s)
                    if s not in seen:
                        seen.add(s)
                        nxt.append(s)
        front = nxt
    return steps


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    roll = data[1:n + 1]
    kids = data[n + 1:]
    level = [1]
    total = 0
    while level:
        total += fewest([roll[v - 1] for v in level])
        level = [c for v in level for c in kids[2 * v - 2:2 * v] if c]
    print(total)


main()
