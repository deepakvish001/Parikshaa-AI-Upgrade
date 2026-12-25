import sys


def fewest_drops(k, n):
    # Return the fewest drops that always find the breaking floor.
    if k == 1:
        return n
    reach = [0] * (k + 1)
    drops = 0
    while reach[k] + 1 < n:
        drops += 1
        for e in range(k, 0, -1):
            reach[e] += reach[e - 1] + 1  # viz: grow
    return drops


def main():
    k, n = map(int, sys.stdin.read().split())
    print(fewest_drops(k, n))


main()
