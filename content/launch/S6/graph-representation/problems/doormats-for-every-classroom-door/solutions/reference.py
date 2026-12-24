import sys


def mat_count(n, a, b):
    # corridor i joins a[i] and b[i]. Return the mats of rooms 1..n.
    count = [0] * (n + 1)
    for u, v in zip(a, b):
        count[u] += 1
        count[v] += 1  # viz: add
    return count[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    print(*mat_count(n, a, b))


main()
