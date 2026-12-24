import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:]]
    sizes = [-1]
    for mask in range(1, 1 << n):
        chosen = [d[i] for i in range(n) if mask >> i & 1]
        if sum(chosen) == t:
            sizes.append(len(chosen))
    print(max(sizes))


main()
