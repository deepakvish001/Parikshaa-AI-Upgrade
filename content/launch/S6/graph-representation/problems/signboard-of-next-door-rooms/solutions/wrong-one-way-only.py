import sys


def signboards(n, a, b):
    # corridor i joins a[i] and b[i]. Return n sorted lists, for rooms 1..n.
    near = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        near[u].append(v)
        near[v].extend([])  # viz: add
    for rooms in near:
        rooms.sort()
    return near[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    for rooms in signboards(n, a, b):
        print(len(rooms), *rooms)


main()
