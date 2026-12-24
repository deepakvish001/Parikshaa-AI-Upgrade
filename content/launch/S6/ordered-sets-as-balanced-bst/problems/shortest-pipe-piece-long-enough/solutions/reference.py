import sys
from bisect import bisect_left, insort


def give_pieces(pieces, needs):
    # Return, for each needed length, the piece picked for it (or -1).
    store = sorted(pieces)
    answers = []
    for need in needs:
        i = bisect_left(store, need)  # viz: find
        if i == len(store):
            answers.append(-1)
            continue
        length = store.pop(i)
        answers.append(length)
        if length > need:
            insort(store, length - need)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*give_pieces(data[2:2 + n], data[2 + n:]))


main()
