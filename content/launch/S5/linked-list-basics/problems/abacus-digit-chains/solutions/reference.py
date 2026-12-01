import sys

# All digit nodes live in one array pool: node k holds the digit val[k] and the link nxt[k] (-1 = none).
val = []
nxt = []


def new_node(d):
    val.append(d)
    nxt.append(-1)
    return len(val) - 1


def build(digits):
    # Build a list from the digits in list order (units digit first) and return its head.
    dummy = new_node(0)
    tail = dummy
    for d in digits:
        k = new_node(d)
        nxt[tail] = k
        tail = k
    return nxt[dummy]


def add_lists(a, b):
    # a and b are the heads of two digit lists, units digit first. Returns the head of a new
    # list with the digits of the sum, units digit first. A dummy head and a tail make each
    # append O(1).
    dummy = new_node(0)
    tail = dummy
    carry = 0
    while a != -1 or b != -1:
        s = carry
        if a != -1:
            s += val[a]
            a = nxt[a]
        if b != -1:
            s += val[b]
            b = nxt[b]
        carry = s // 10
        k = new_node(s % 10)
        nxt[tail] = k
        tail = k  # viz: digit
    if carry > 0:
        k = new_node(carry)
        nxt[tail] = k
        tail = k  # viz: carry
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        la, lb = int(data[pos]), int(data[pos + 1])
        pos += 2
        val.clear()
        nxt.clear()
        a = build(int(x) for x in data[pos:pos + la])
        pos += la
        b = build(int(x) for x in data[pos:pos + lb])
        pos += lb
        head = add_lists(a, b)
        digits = []
        k = head
        while k != -1:
            digits.append(val[k])
            k = nxt[k]
        out.append(" ".join(map(str, digits)))
    sys.stdout.write("\n".join(out) + "\n")


main()
