import sys


def reverse_chain(nxt, head):
    # Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev


def add_lists(val, nxt, head_a, head_b, free):
    # val[i] is the digit on slip i, nxt[i] the next slip (0 = none); both numbers start with the most
    # significant digit. Slots free, free + 1, ... are unused: the slips of the sum are made there.
    # Returns the first slip of the sum, most significant digit first.
    a = reverse_chain(nxt, head_a)  # now the units digit comes first
    b = reverse_chain(nxt, head_b)
    dummy = free  # a dummy slip before the sum, so appending needs no special case
    free += 1
    nxt[dummy] = 0
    tail = dummy
    carry = 0
    # BUG: the loop stops when both numbers run out, so a carry out of the front digit is lost
    # (999 + 1 gives 000 instead of 1000).
    while a != 0 or b != 0:
        s = carry
        if a != 0:
            s += val[a]
            a = nxt[a]
        if b != 0:
            s += val[b]
            b = nxt[b]
        node = free
        free += 1
        val[node] = s % 10
        nxt[node] = 0
        carry = s // 10
        nxt[tail] = node
        tail = node
    head_sum = reverse_chain(nxt, nxt[dummy])
    return head_sum


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, ha = int(data[pos]), int(data[pos + 1])
        pos += 2
        a_val = data[pos:pos + n]
        a_nxt = data[pos + n:pos + 2 * n]
        pos += 2 * n
        m, hb = int(data[pos]), int(data[pos + 1])
        pos += 2
        b_val = data[pos:pos + m]
        b_nxt = data[pos + m:pos + 2 * m]
        pos += 2 * m
        size = n + m + max(n, m) + 3
        val = [0] * size
        nxt = [0] * size
        for i in range(n):  # slips of the first number are 1..n
            val[i + 1] = int(a_val[i])
            nxt[i + 1] = int(a_nxt[i])
        for j in range(m):  # slips of the second number are n + 1 .. n + m
            val[n + j + 1] = int(b_val[j])
            x = int(b_nxt[j])
            nxt[n + j + 1] = x + n if x != 0 else 0
        head = add_lists(val, nxt, ha, hb + n, n + m + 1)
        digits = []
        cur = head
        while cur != 0:
            digits.append(val[cur])
            cur = nxt[cur]
        out.append("".join(map(str, digits)))
    sys.stdout.write("\n".join(out) + "\n")


main()
