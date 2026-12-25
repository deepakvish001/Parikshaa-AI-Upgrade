import sys


def aisle_pairs(N, doors, times, rows):
    N -= 1
    front, rear = [], []
    for door, t, a in zip(doors, times, rows):
        if door == "F":
            front.append((t, t + 2 * a))
        else:
            rear.append((t - 2 * a + N + 1, t + N + 1))
    front.sort()
    rear.sort()
    size = max((r for _, r in front), default=0) + 1
    tree = [0] * (size + 1)
    total = added = 0
    nxt = 0
    for limit, low in rear:
        while nxt < len(front) and front[nxt][0] <= limit:
            i = front[nxt][1]
            while i <= size:
                tree[i] += 1  # viz: add
                i += i & -i
            added += 1
            nxt += 1
        below = 0
        i = min(low - 1, size)
        while i > 0:
            below += tree[i]
            i -= i & -i
        total += added - below  # viz: ask
    return total


def main():
    data = sys.stdin.read().split()
    N = int(data[1])
    doors = data[2::3]
    times = [int(x) for x in data[3::3]]
    rows = [int(x) for x in data[4::3]]
    print(aisle_pairs(N, doors, times, rows))


main()
