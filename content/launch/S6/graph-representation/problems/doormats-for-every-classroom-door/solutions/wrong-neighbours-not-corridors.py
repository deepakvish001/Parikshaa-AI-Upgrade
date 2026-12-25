import sys


def mat_count(n, a, b):
    # corridor i joins a[i] and b[i]. Return the mats of rooms 1..n.
    near = [set() for _ in range(n + 1)]
    for u, v in zip(a, b):
        near[u].add(v)
        near[v].add(u)
    return [len(s) for s in near[1:]]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    print(*mat_count(n, a, b))


main()
