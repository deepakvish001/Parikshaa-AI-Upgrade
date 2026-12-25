import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m = data[0], data[1]
    start = tuple(data[2:])
    goal = (0,) * n
    dist = {start: 0}
    queue = [start]
    for state in queue:
        for i in range(n):
            wheels = list(state)
            wheels[i] = (wheels[i] + 1) % m
            wheels[(i + 1) % n] = (wheels[(i + 1) % n] + 1) % m
            after = tuple(wheels)
            if after not in dist:
                dist[after] = dist[state] + 1
                queue.append(after)
    print(dist.get(goal, -1))


main()
