import sys


def flatten_diary(n, val, after, side):
    # val, after, side use entries 1..n. Return the list of work codes.
    answer = []
    waiting = []
    node = 1
    while node:
        answer.append(val[node])  # viz: visit
        if side[node]:
            if after[node]:
                waiting.append(after[node])
            node = side[node]
        elif after[node]:
            node = after[node]
        else:
            node = waiting.pop() if waiting else 0
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    val = [0] + data[1:n + 1]
    after = [0] + data[n + 1:2 * n + 1]
    side = [0] + data[2 * n + 1:3 * n + 1]
    print(*flatten_diary(n, val, after, side))


main()
