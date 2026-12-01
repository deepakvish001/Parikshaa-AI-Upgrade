import sys

# The ring: slots (size cap), front = slot of the oldest item, count = items stored. None marks a free slot.
slots = []
cap = 0
front = 0
count = 0
copies = 0  # items copied by all the growths so far


def grow():
    # Make a ring twice as big and copy the items in queue order into slots 0..count-1.
    global slots, cap, front, copies
    bigger = [None] * (2 * cap)
    for i in range(count):
        bigger[i] = slots[(front + i) % cap]
    copies += count
    slots = bigger
    cap = 2 * cap
    front = 0


def push_item(x):
    global count
    # Mistake: grows one push too early, as if one slot always had to stay free.
    if count == cap - 1:
        grow()
    rear = (front + count) % cap
    slots[rear] = x
    count += 1


def pop_item():
    # Return the oldest item and free its slot, or -1 if the ring is empty.
    global front, count
    if count == 0:
        return -1
    x = slots[front]
    slots[front] = None
    front = (front + 1) % cap
    count -= 1
    return x


def main():
    global slots, cap
    data = sys.stdin.buffer.read().split()
    cap, q = int(data[0]), int(data[1])
    slots = [None] * cap
    out = []
    p = 2
    for _ in range(q):
        if data[p] == b"P":
            push_item(int(data[p + 1]))
            p += 2
        else:
            x = pop_item()
            out.append("EMPTY" if x == -1 else str(x))
            p += 1
    out.append(f"{cap} {front} {copies}")
    out.append(" ".join("." if v is None else str(v) for v in slots))
    sys.stdout.write("\n".join(out) + "\n")


main()
