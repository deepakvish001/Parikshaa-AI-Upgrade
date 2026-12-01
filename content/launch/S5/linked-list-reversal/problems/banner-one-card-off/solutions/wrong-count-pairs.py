import sys


def can_fix_with_one(nxt, ch, n, head):
    # Reads the banner into a list, then counts the pairs (i, n - 1 - i) with different letters.
    s = []
    cur = head
    while cur != 0:
        s.append(ch[cur])
        cur = nxt[cur]
    bad = sum(1 for i in range(n // 2) if s[i] != s[n - 1 - i])
    # BUG: "one bad pair means one card to remove". But removing a card shifts every card after it,
    # so the pairs change: t a b b i t has one bad pair and still cannot be fixed, while a x b c b a
    # has two bad pairs and is fixed by removing x.
    return bad <= 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        ch = " " + data[pos + 2].decode()
        pos += 3
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append("YES" if can_fix_with_one(nxt, ch, n, head) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
