import sys


def merge_two(a, b):
    out = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out


def merge_rounds(lists):
    # Mistake: merges the lists one by one into a growing result instead of in rounds of pairs.
    # The final list is right, but the big result is written again in every step, so the moves
    # are different (and with k = 1000 lists this is about k * N / 2 writes: far too slow).
    acc = lists[0]
    moves = 0
    for t in range(1, len(lists)):
        moves += len(acc) + len(lists[t])
        acc = merge_two(acc, lists[t])
    return acc, moves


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
