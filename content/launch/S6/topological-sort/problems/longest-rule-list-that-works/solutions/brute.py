import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    answer = None
    for k in range(m + 1):
        used = set()
        order = []
        while True:
            blocked = {v for u, v in rules[:k] if u not in used}
            free = [x for x in range(1, n + 1) if x not in used and x not in blocked]
            if not free:
                break
            used.add(free[0])
            order.append(free[0])
        if len(order) < n:
            break
        answer = (k, order)
    print(answer[0])
    print(*answer[1])


main()
