import sys


def flatten_diary(n, val, after, side):
    # val, after, side use entries 1..n. Return the list of work codes.
    answer = []
    waiting = [1]
    for node in waiting:
        while node:
            answer.append(val[node])
            if side[node]:
                waiting.append(side[node])
            node = after[node]
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    val = [0] + data[1:n + 1]
    after = [0] + data[n + 1:2 * n + 1]
    side = [0] + data[2 * n + 1:3 * n + 1]
    print(*flatten_diary(n, val, after, side))


main()
