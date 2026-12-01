import sys


def give_from(i):
    # Friends 1..i-1 already have a receiver. Choose one for friend i.
    if i > n:
        # Base case: everyone gives one gift. Record this way.
        way = " ".join(map(str, p[1:]))  # viz: done
        ways.append(way)
        return
    # Try receivers in increasing order, so the ways come out in dictionary order.
    for v in range(1, n + 1):
        if used[v] or v == i or v == room[i]:
            continue  # taken already, yourself, or your roommate
        p[i] = v
        used[v] = True  # viz: choose
        give_from(i + 1)
        used[v] = False  # undo: v can receive from someone else in later ways


def main():
    global n, room, p, used, ways
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    room = [0] + [int(x) for x in data[1:1 + n]]
    p = [0] * (n + 1)
    used = [False] * (n + 1)
    ways = []
    give_from(1)
    sys.stdout.write("\n".join([str(len(ways))] + ways) + "\n")


main()
