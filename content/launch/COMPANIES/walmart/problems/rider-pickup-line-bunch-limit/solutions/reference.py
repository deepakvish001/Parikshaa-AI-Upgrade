import sys


def serve_order(c, events):
    # An event 0 serves; g > 0 is a rider of app g. Return the answers of the serves.
    line = deque()
    newest = {}
    rider = 0
    served = []
    for i, g in enumerate(events):
        if g == 0:
            if not line:
                served.append(-1)
                continue
            served.append(line[0].popleft())  # viz: serve
            if not line[0]:
                line.popleft()
            continue
        rider += 1
        bunch = newest.get(g)
        if bunch and len(bunch) < c:
            bunch.append(rider)  # viz: join
        else:
            newest[g] = deque([rider])
            line.append(newest[g])  # viz: start
    return served


def main():
    data = sys.stdin.read().split()
    c = int(data[1])
    events = [int(x) for x in data[2:]]
    print(*serve_order(c, events))


from collections import deque
main()
