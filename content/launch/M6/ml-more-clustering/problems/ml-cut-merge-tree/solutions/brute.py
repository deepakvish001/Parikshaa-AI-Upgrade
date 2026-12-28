import sys


def numbers(n, joins):
    groups = {i: [i] for i in range(n)}
    for i, (a, b) in joins:
        groups[n + i] = groups.pop(a) + groups.pop(b)
    answer = [-1] * n
    free = 0
    for call in range(n):
        if answer[call] == -1:
            for members in groups.values():
                if call in members:
                    for m in members:
                        answer[m] = free
            free += 1
    return answer


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, line, k = rows[at].split()
        n, line, k = int(n), float(line), int(k)
        joins = [rows[at + 1 + i].split() for i in range(n - 1)]
        at += n
        low = [(i, (int(a), int(b))) for i, (a, b, h) in enumerate(joins) if float(h) <= line]
        first = [(i, (int(a), int(b))) for i, (a, b, h) in enumerate(joins)]
        while n - len(first) < k:
            first.pop()
        print(*numbers(n, low))
        print(*numbers(n, first))


main()
