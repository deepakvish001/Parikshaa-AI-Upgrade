import sys

# The rack: cap slots, size thalis on it, copies = thalis moved so far.
cap = 1
size = 0
copies = 0


def add_thalis(k):
    # k thalis arrive one by one. A thali that finds the rack full first doubles it (moving every thali).
    # We jump over whole runs of free slots, so the loop runs once per doubling, not once per thali.
    global cap, size, copies
    while k > 0:
        if size == cap:
            copies += size
            cap *= 2  # viz: grow
        take = min(cap - size, k)
        size += take
        k -= take


def remove_thalis(k):
    # k thalis leave one by one. After a thali leaves, if cap > 1 and 4 * size <= cap, the rack is
    # halved and the remaining thalis are moved. We jump straight to the next size that triggers it.
    global cap, size, copies
    while k > 0:
        if cap == 1:
            size -= k
            k = 0
            break
        low = cap // 4  # the rack is halved when size reaches low
        need = size - low  # removals until that happens; at least 1, because 4 * size > cap now
        if k < need:
            size -= k
            k = 0
        else:
            size = low
            k -= need
            copies += size
            cap //= 2  # viz: shrink


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for _ in range(q):
        op, k = data[pos], int(data[pos + 1])
        pos += 2
        if op == b"+":
            add_thalis(k)
        else:
            remove_thalis(k)
    print(copies, cap)


main()
