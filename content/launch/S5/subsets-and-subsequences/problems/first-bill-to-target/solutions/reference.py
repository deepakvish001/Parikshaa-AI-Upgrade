import sys

sys.setrecursionlimit(10000)


def find_first(a, i, s, k, cur):
    # Returns True if the notes a[i..] can add to s and reach exactly k.
    # cur holds the 1-based indices taken so far. On True, cur is left holding the answer.
    if i == len(a):
        ok = s == k  # viz: leaf
        return ok
    # Take note i first.
    cur.append(i + 1)
    if find_first(a, i + 1, s + a[i], k, cur):
        return True  # viz: keep
    # Taking it did not work: undo, then try skipping it.
    cur.pop()  # viz: undo
    return find_first(a, i + 1, s, k, cur)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        cur = []
        if find_first(a, 0, 0, k, cur):
            out.append(" ".join(map(str, cur)))
        else:
            out.append("-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
