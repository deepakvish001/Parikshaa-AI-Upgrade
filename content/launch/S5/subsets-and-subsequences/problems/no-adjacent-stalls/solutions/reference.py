import sys

sys.setrecursionlimit(10000)

n = 0
a = []
suffix = []


def count_ways(i, need):
    # Stalls 0..i-1 are decided; need = how much footfall is still missing to reach S.
    # Pruning: even taking every stall from i on (neighbours too) cannot reach S.
    if need > suffix[i]:
        return 0  # viz: prune
    # Base case: no stall is left (i is n, or n + 1 after picking the last stall).
    if i >= n:
        ok = 1 if need <= 0 else 0
        return ok  # viz: leaf
    skip = count_ways(i + 1, need)  # stall i gets no show
    pick = count_ways(i + 2, need - a[i])  # stall i gets a show, so stall i + 1 cannot
    total = skip + pick  # viz: combine
    return total


def main():
    global n, a, suffix
    data = sys.stdin.buffer.read().split()
    n, s = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # suffix[i] = a[i] + ... + a[n - 1]; two extra zeros because a pick at n - 1 jumps to n + 1.
    suffix = [0] * (n + 2)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + a[i]
    sys.stdout.write(str(count_ways(0, s)) + "\n")


main()
