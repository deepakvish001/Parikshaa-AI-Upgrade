import sys
from bisect import bisect_left, insort


def late_board(messages):
    # messages holds (word, t, m); t and m are 0 where the message has none.
    late = {}
    order = []
    boards = []
    for word, t, m in messages:
        if word == "board":
            boards.append([train for _, train in order[:3]])  # viz: show
            continue
        total = m
        if t in late:
            if word == "arrive":
                order.pop(bisect_left(order, (-late[t], t)))
            total += late.pop(t)
        if word == "delay":
            late[t] = total
            insort(order, (-total, t))  # viz: place
    return boards


def main():
    data = sys.stdin.read().split()
    messages = []
    i = 1
    while i < len(data):
        if data[i] == "delay":
            messages.append(("delay", int(data[i + 1]), int(data[i + 2])))
            i += 3
        elif data[i] == "arrive":
            messages.append(("arrive", int(data[i + 1]), 0))
            i += 2
        else:
            messages.append(("board", 0, 0))
            i += 1
    for trains in late_board(messages):
        print(*(trains or [-1]))


main()
