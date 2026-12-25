import sys


def first_meeting(nxt, questions):
    # nxt[0] is 0, nxt[i] is the habit of student i. Return a list of (second, student), or None for never.
    up = [nxt]
    for _ in range(16):
        last = up[-1]
        up.append([last[x] for x in last])
    jumps = [(1 << j, up[j]) for j in range(16, -1, -1)]
    result = []
    for a, b in questions:
        x, y, second = a, b, 0
        meet = None
        if a == b:
            meet = (0, a)
        else:
            for length, table in jumps:
                if table[x] != table[y]:
                    x, y, second = table[x], table[y], second + length
            if nxt[x] == nxt[y]:
                meet = (second + 1, nxt[x])
        result.append(meet)  # viz: ask
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nxt = [0] + [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    questions = zip(rest[0::2], rest[1::2])
    for meet in first_meeting(nxt, questions):
        print(-1 if meet is None else f"{meet[0]} {meet[1]}")


main()
