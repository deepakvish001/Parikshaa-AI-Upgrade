import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    seen = []
    for x in data[2:2 + q]:
        seen.append(int(x))
        order = sorted(seen, reverse=True)
        print(order[k - 1] if len(order) >= k else -1)


main()
