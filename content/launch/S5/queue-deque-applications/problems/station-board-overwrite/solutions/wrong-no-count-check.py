import sys

n = 0
slots = []
front = 0
count = 0


def add_number(x):
    # The next free slot is front + count, wrapped with % n.
    global front, count
    rear = (front + count) % n
    slots[rear] = x
    if count == n:
        # Full: rear was the oldest number's slot, so x replaced it and the oldest is now the next slot.
        front = (front + 1) % n
    else:
        count += 1


def drop_oldest():
    # Return the oldest number and remove it, or -1 when the board is empty.
    global front, count
    if count == 0:
        return -1
    x = slots[front]
    front = (front + 1) % n
    count -= 1
    return x


def kth_oldest(k):
    # Only the count numbers from front are real; a bigger k has no answer.
    # Mistake: k is never compared with count, so a slot that holds an old or empty value is read.
    slot = (front + k - 1) % n
    return slots[slot]


def main():
    global n, slots
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    slots = [0] * n
    out = []
    p = 2
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"A":
            add_number(int(data[p]))
            p += 1
        elif op == b"D":
            x = drop_oldest()
            out.append("EMPTY" if x == -1 else str(x))
        else:
            x = kth_oldest(int(data[p]))
            p += 1
            out.append("NONE" if x == -1 else str(x))
    left = [str(slots[(front + i) % n]) for i in range(count)]
    out.append(" ".join(left) if left else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
