import sys


def can_cross(stones):
    jumps = [{0}]
    for i in range(1, len(stones)):
        here = set()
        for j in range(i):
            d = stones[i] - stones[j]
            back = jumps[j]
            if d in back or d - 1 in back or d + 1 in back:
                if not here:
                    here.add(d)
        jumps.append(here)  # viz: stone
    return len(jumps[-1]) > 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print("YES" if can_cross(data[1:]) else "NO")


main()
