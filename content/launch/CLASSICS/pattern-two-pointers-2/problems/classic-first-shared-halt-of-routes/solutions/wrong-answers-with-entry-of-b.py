import sys


def first_shared(nxt, a, b):
    # nxt[h] is the halt after h, 0 if the road ends. nxt[0] is unused.
    def entry(head):
        slow = fast = head
        while True:
            if fast == 0 or nxt[fast] == 0:
                return 0
            slow, fast = nxt[slow], nxt[nxt[fast]]  # viz: race
            if fast != 0 and slow == fast:
                break
        slow = head
        while slow != fast:
            slow, fast = nxt[slow], nxt[fast]
        return slow

    def length(head, stop):
        count = 0
        while head != stop:
            head = nxt[head]
            count += 1
        return count

    in_a, in_b = entry(a), entry(b)
    if (in_a == 0) != (in_b == 0):
        return 0
    if in_a != in_b:
        at = nxt[in_a]
        while at != in_a and at != in_b:
            at = nxt[at]
        return in_b if at == in_b else 0
    extra = length(a, in_a) - length(b, in_b)
    x, y = a, b
    while extra > 0:
        x, extra = nxt[x], extra - 1  # viz: skip
    while extra < 0:
        y, extra = nxt[y], extra + 1
    while x != y:
        x, y = nxt[x], nxt[y]  # viz: pair
    return x


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        nxt = [0] + [int(x) for x in data[pos + 3 : pos + 3 + n]]
        pos += 3 + n
        print(first_shared(nxt, a, b))


main()
