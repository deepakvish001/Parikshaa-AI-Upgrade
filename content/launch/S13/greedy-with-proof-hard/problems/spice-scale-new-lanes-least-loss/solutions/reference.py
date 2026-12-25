import sys


def least_losses(lanes):
    # lanes[c] is a list of pairs (t, w), front first. Return one value for each c.
    blocks = []  # (time, weight) of every block, lane after lane
    first = [0]
    inside = []
    for lane in lanes:
        low, clock, loss = len(blocks), 0, 0
        for t, w in lane:
            clock += t
            loss += clock * w
            while len(blocks) > low and blocks[-1][1] * t < w * blocks[-1][0]:
                pt, pw = blocks.pop()
                t += pt
                w += pw
            blocks.append((t, w))
        first.append(len(blocks))
        inside.append(loss)
    size = len(blocks)
    # The shift is larger than the smallest gap between two different ratios needs.
    order = sorted(range(size), key=lambda i: -((blocks[i][1] << 60) // blocks[i][0]))
    rank = [0] * size
    for position, i in enumerate(order):
        rank[i] = position + 1
    times = [0] * (size + 1)
    weights = [0] * (size + 1)
    total = all_weight = 0
    answers = []
    for c in range(len(lanes)):
        total += inside[c]
        mine = range(first[c], first[c + 1])
        for i in mine:
            t, w = blocks[i]
            x = rank[i]
            before = weight_before = 0
            while x:
                before += times[x]
                weight_before += weights[x]
                x &= x - 1
            total += before * w + t * (all_weight - weight_before)
        for i in mine:
            t, w = blocks[i]
            all_weight += w
            x = rank[i]
            while x <= size:
                times[x] += t
                weights[x] += w
                x += x & -x
        answers.append(total)  # viz: lane
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    lanes = []
    p = 1
    for _ in range(data[0]):
        end = p + 1 + 2 * data[p]
        lanes.append(list(zip(data[p + 1:end:2], data[p + 2:end:2])))
        p = end
    print("\n".join(map(str, least_losses(lanes))))


main()
