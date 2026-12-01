import sys


def rotate_right(nxt, head, k):
    # Correct answers, but slow: it does what the story says, one week at a time. Each step walks
    # to the last guard and moves it to the top, so the work is O(n * k), and k can be 10^18.
    for _ in range(k):
        if nxt[head] == 0:
            continue
        before = head
        while nxt[nxt[before]] != 0:
            before = nxt[before]
        last = nxt[before]
        nxt[before] = 0
        nxt[last] = head
        head = last
    return head


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        badge = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            badge[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = rotate_right(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(badge[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
