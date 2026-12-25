import sys


hidden = ""
asked = 0


def ask(group):
    global asked
    asked += 1
    if asked > 256:
        print("Too many questions")
        sys.exit(0)
    return sum(1 for box in set(group) if hidden[box - 1] == "1")


def decode(replies):
    # the kings of a plan with len(replies) questions, as a list of 0 and 1
    if len(replies) == 1:
        return replies
    half = len(replies) // 2
    second = replies[1]
    x, y, extra = [0], [second], []
    for i in range(1, half):
        rest = replies[2 * i] + replies[2 * i + 1] - second
        extra.append(rest % 2)
        x.append(rest // 2)
        y.append(replies[2 * i] - rest // 2 - rest % 2)
    x[0] = replies[0] - second - sum(extra)
    return decode(x) + decode(y) + extra


def find_kings(n):
    # Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
    plan, size = [[1]], 1
    while size < n:
        bigger = []
        for i, row in enumerate(plan):
            shifted = [box + size for box in row]
            if i == 0:
                bigger.append(list(range(1, 2 * size + len(plan))))
                bigger.append(shifted)
            else:
                inside = set(shifted)
                bigger.append(row + shifted + [2 * size + i])
                bigger.append(row + [b for b in range(size + 1, 2 * size + 1) if b not in inside])
        size = 2 * size + len(plan) - 1
        plan = bigger
    replies = []
    for row in plan:
        group = [box for box in row if box <= n]
        replies.append(ask(group))  # viz: ask
    groups = [[box - 1 for box in row if box <= n] for row in plan]
    for filling in range(1 << n):
        if all(sum(filling >> b & 1 for b in g) == r for g, r in zip(groups, replies)):
            return "".join(str(filling >> b & 1) for b in range(n))


def main():
    global hidden
    data = sys.stdin.read().split()
    hidden = data[1]
    print(find_kings(int(data[0])))


main()
