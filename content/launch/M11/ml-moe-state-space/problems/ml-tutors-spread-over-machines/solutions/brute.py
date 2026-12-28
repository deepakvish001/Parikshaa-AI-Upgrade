import sys


def deal(experts, machines):
    seats = [[] for _ in range(machines)]
    for e in range(experts):
        seats[e % machines].append(e)
    return seats


def bill(d, h, layers, experts, k, shared, width, machines, tokens, memory):
    tutor = 0
    for rows, cols in ((d, h), (h, d), (1, h), (1, d)):
        tutor += rows * cols
    copied = shared
    total = shared
    active = shared
    for _ in range(layers):
        copied += d * experts
        total += d * experts + experts * tutor
        active += d * experts + k * tutor

    def fullest(count):
        return max(width * (copied + layers * len(s) * tutor) for s in deal(experts, count))

    away = 0
    for own in deal(experts, machines):
        for e in range(experts):
            if e not in own:
                away += 1
    # every (machine, tutor) pair carries tokens * k / experts visits a layer
    visits = away * tokens * k * layers
    assert visits % experts == 0
    sent = visits // experts * 2 * d * width
    fewest = 0
    for count in range(1, experts + 1):
        if fullest(count) <= memory:
            fewest = count
            break
    return total, active, fullest(machines), sent, fewest


for row in sys.stdin.read().split("\n")[1:]:
    if row.strip():
        print(*bill(*[int(x) for x in row.split()]))
