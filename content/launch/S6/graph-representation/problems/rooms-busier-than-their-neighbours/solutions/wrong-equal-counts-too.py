import sys


def busy_rooms(n, a, b):
    # corridor i joins a[i] and b[i]. Return how many rooms need a prefect.
    doors = [0] * (n + 1)
    for u, v in zip(a, b):
        doors[u] += 1
        doors[v] += 1
    total = [0] * (n + 1)
    for u, v in zip(a, b):
        total[u] += doors[v]
        total[v] += doors[u]  # viz: share
    answer = 0
    for r in range(1, n + 1):
        if doors[r] > 0 and doors[r] * doors[r] >= total[r]:
            answer += 1
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    print(busy_rooms(n, a, b))


main()
