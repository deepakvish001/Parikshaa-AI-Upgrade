import sys


def longest_swim(n, colour, parent):
    # colour is a string (bud i has colour[i - 1]); parent[i] is the parent of bud i. Return the answer.
    down = [1] * (n + 1)
    best = 1
    for i in range(n, 1, -1):
        p = parent[i]
        if colour[i - 1] != colour[p - 1]:
            best = max(best, down[p] + down[i])
            down[p] = max(down[p], down[i] + 1)  # viz: join
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[2:]]
    print(longest_swim(n, data[1], parent))


main()
