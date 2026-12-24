import sys


def count_rounds(n, t, a, b, w):
    # corridor i joins a[i] and b[i] and takes w[i] seconds. Return the allowed rounds.
    times = [[] for _ in range(n + 1)]
    for u, v, s in zip(a, b, w):
        times[u].append(s)
        times[v].append(s)
    answer = 0
    for room in range(1, n + 1):
        mine = sorted(times[room])
        low, high = 0, len(mine) - 1
        while low < high:
            if mine[low] + mine[high] <= t:
                answer += high - low
                low += 1  # viz: move
            else:
                high -= 1  # viz: drop
    return answer


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[2])
    a = [int(x) for x in data[3::3]]
    b = [int(x) for x in data[4::3]]
    w = [int(x) for x in data[5::3]]
    print(count_rounds(n, t, a, b, w))


main()
