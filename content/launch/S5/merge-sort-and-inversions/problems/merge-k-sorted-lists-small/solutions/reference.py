import sys


def merge_two(a, b):
    # The usual merge of two sorted lists. It writes len(a) + len(b) numbers.
    out = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    while i < len(a):
        out.append(a[i])
        i += 1
    while j < len(b):
        out.append(b[j])
        j += 1
    return out


def merge_rounds(lists):
    # Merge in rounds: pairs (1, 2), (3, 4), ... ; an odd last list waits, at the end, for free.
    # Returns the one sorted list and the total number of moves (numbers written).
    moves = 0
    rnd = 0
    while len(lists) > 1:
        rnd += 1
        nxt = []
        for t in range(0, len(lists) - 1, 2):
            cost = len(lists[t]) + len(lists[t + 1])
            nxt.append(merge_two(lists[t], lists[t + 1]))
            moves += cost  # viz: merge
        if len(lists) % 2 == 1:
            nxt.append(lists[-1])  # viz: carry
        lists = nxt
    return lists[0], moves


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[0])
    pos = 1
    lists = []
    for _ in range(k):
        m = int(data[pos])
        lists.append([int(x) for x in data[pos + 1:pos + 1 + m]])
        pos += 1 + m
    merged, moves = merge_rounds(lists)
    sys.stdout.write(" ".join(map(str, merged)) + "\n" + str(moves) + "\n")


main()
