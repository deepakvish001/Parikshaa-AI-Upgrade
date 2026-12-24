import sys


def trap_rooms(n, a, b):
    # corridor i goes from a[i] to b[i]. Return the sorted trap rooms.
    into = [0] * (n + 1)
    leave = [0] * (n + 1)
    for u, v in zip(a, b):
        leave[u] += 1
        into[v] += 1  # viz: walk
    return [r for r in range(1, n + 1) if into[r] > 0 and leave[r] == 0]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    traps = trap_rooms(n, a, b)
    print(len(traps))
    if traps:
        print(*traps)


main()
