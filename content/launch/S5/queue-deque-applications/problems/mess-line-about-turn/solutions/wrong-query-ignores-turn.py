import sys

# The line lives in a ring of cap slots: the physical front is slot head, and size people follow it.
# rev = True means "about turn" was called an odd number of times: the logical front is the physical back.
cap = 1
a = []
head = 0
size = 0
rev = False


def put_at_physical_front(x):
    global head
    head = (head - 1 + cap) % cap
    a[head] = x


def put_at_physical_back(x):
    a[(head + size) % cap] = x


def join_front(x):
    global size
    if rev:
        put_at_physical_back(x)
    else:
        put_at_physical_front(x)
    size += 1


def join_back(x):
    global size
    if rev:
        put_at_physical_front(x)
    else:
        put_at_physical_back(x)
    size += 1


def take_physical_front():
    global head, size
    x = a[head]
    head = (head + 1) % cap
    size -= 1
    return x


def take_physical_back():
    global size
    x = a[(head + size - 1) % cap]
    size -= 1
    return x


def leave_front():
    # Remove the person at the logical front and return them, or -1 if the line is empty.
    if size == 0:
        return -1
    x = take_physical_back() if rev else take_physical_front()
    return x


def leave_back():
    if size == 0:
        return -1
    x = take_physical_front() if rev else take_physical_back()
    return x


def about_turn():
    # O(1): nobody moves, we only swap which end we call the front.
    global rev
    rev = not rev


def person_at(i):
    # The i-th person from the logical front, or -1 if the line is shorter than i.
    if i > size:
        return -1
    # Mistake: the about-turn flag is forgotten here, so after R the question counts from the old front.
    off = i - 1
    slot = (head + off) % cap
    return a[slot]


def main():
    global cap, a
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    cap = q
    a = [0] * cap
    out = []
    p = 1
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"F":
            join_front(int(data[p]))
            p += 1
        elif op == b"B":
            join_back(int(data[p]))
            p += 1
        elif op == b"f" or op == b"b":
            x = leave_front() if op == b"f" else leave_back()
            out.append("EMPTY" if x == -1 else str(x))
        elif op == b"R":
            about_turn()
        else:
            x = person_at(int(data[p]))
            p += 1
            out.append("NONE" if x == -1 else str(x))
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
