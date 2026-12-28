import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, default = data[at:at + 3]
        at += 3
        rows = [data[at + 4 * i:at + 4 * i + 4] for i in range(n)]
        at += 4 * n
        answer = []
        for _ in range(q):
            name, day = data[at], data[at + 1]
            at += 2
            best = None
            for item, start, typed, price in rows:
                if item == name and typed <= day:
                    if best is None or (start, typed) >= best[0]:
                        best = ((start, typed), price)
            answer.append(default if best is None else best[1])
        print(*answer)


main()
