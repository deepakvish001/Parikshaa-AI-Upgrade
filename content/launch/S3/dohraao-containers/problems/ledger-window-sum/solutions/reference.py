import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q, k = int(data[0]), int(data[1])
    # The screen is a window with 2 open ends: pay adds at the back and may drop the oldest
    # entry at the front; undo removes at the back. Here the window is book[head:]: dropping
    # moves head right, undo pops the end. screen_sum is updated on every change, so total is
    # O(1). Python ints never overflow; in C++ and Java the sum needs 64 bits.
    book = []
    head = 0
    screen_sum = 0
    pos = 2
    for i in range(q):
        op = data[pos]
        if op == b"pay":
            x = int(data[pos + 1])
            pos += 2
            book.append(x)
            screen_sum += x                                                    # viz: pay
            if len(book) - head > k:   # push first, then drop: the screen keeps k entries
                screen_sum -= book[head]
                head += 1                                                      # viz: drop
        elif op == b"undo":
            pos += 1
            if len(book) > head:
                screen_sum -= book.pop()                                       # viz: undo
        else:
            pos += 1
            out.append(str(screen_sum))                                        # viz: total
    sys.stdout.write("\n".join(out) + "\n")


main()
