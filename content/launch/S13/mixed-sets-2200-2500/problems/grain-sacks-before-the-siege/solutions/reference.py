import sys


def cheapest_supply(have, low, high, toll):
    # Fort i has have[i] and needs low[i]..high[i]; toll[i] is for the road between forts i and i + 1.
    from heapq import heappop, heappush
    if not sum(low) <= sum(have) <= sum(high):
        return -1
    WALL = 10**15
    # falling holds bends x of weight w (cost w for each unit left of x);
    # rising holds the bends of the other side as -x, so both heaps work the same way
    falling, rising = [(0, WALL)], [(0, WALL)]
    move_falling = move_rising = 0
    lowest = 0
    n = len(have)
    for i in range(n):
        move_falling += have[i] - high[i]
        move_rising += low[i] - have[i]
        if i == n - 1:
            break
        extra = 0
        for source, shift, target, other in (
            (falling, move_falling, rising, move_rising),
            (rising, move_rising, falling, move_falling),
        ):
            left = toll[i]
            heappush(source, (shift, left))
            while left:
                key, weight = heappop(source)
                use = weight if weight < left else left
                place = shift - key
                extra += use * place
                key_there = other + place
                if target[0][0] == key_there:  # the same bend, cut before: join it again
                    target[0] = (key_there, target[0][1] + use)
                else:
                    heappush(target, (key_there, use))
                if weight > use:
                    heappush(source, (key, weight - use))
                left -= use
        lowest += extra  # viz: road
    for bends, shift in ((falling, move_falling), (rising, move_rising)):
        for key, weight in bends:
            if shift > key:
                lowest += (shift - key) * weight
    return lowest


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    cut = 1 + 3 * n
    print(cheapest_supply(data[1:cut:3], data[2:cut:3], data[3:cut:3], data[cut:]))


main()
