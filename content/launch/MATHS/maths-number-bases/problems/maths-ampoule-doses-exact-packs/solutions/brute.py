import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
    top = max(q[1] for q in queries)
    sizes = [1, 2]
    while sizes[-1] <= top:
        sizes.append(sizes[-1] + sizes[-2])
    doses = []

    def build(start, total, used):
        for i in range(start, len(sizes)):
            s = total + sizes[i]
            if s > top:
                break
            doses.append((s, used + 1))
            build(i + 2, s, used + 1)

    build(0, 0, 0)
    for low, high, k in queries:
        print(sum(1 for d, u in doses if u == k and low <= d <= high))


main()
