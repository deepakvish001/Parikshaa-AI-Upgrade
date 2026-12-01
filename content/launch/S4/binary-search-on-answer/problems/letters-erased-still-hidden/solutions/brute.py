import sys


def main():
    # Does every wipe 1 at a time, and after each one checks again whether p can still be read.
    data = sys.stdin.buffer.read().split()
    s = list(data[0].decode())
    p = data[1].decode()
    r = int(data[2])
    e = [int(x) for x in data[3:3 + r]]

    def readable(board):
        it = iter(ch for ch in board if ch != "_")
        return all(c in it for c in p)

    if not readable(s):
        print(-1)
        return
    ans = 0
    for t in range(r):
        s[e[t] - 1] = "_"   # a wiped letter leaves a gap; nothing moves
        if not readable(s):
            break
        ans = t + 1
    print(ans)


main()
