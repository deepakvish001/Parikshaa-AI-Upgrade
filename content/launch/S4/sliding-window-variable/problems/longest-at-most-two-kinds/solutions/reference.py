import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:1 + n]]
    # The window is trees l..r (0-based). cnt maps each fruit type in the window to how many
    # trees of that type it holds; a type is erased when its count drops to 0, so len(cnt) is
    # the number of different types in the window.
    cnt = {}
    best = 0
    l = 0
    for r in range(n):
        cnt[t[r]] = cnt.get(t[r], 0) + 1  # grow: tree r joins on the right
        while len(cnt) > 2:  # 3 types: the leftmost tree leaves
            x = t[l]
            cnt[x] -= 1
            if cnt[x] == 0:
                del cnt[x]
            l += 1  # viz: shrink
        if r - l + 1 > best:
            best = r - l + 1  # viz: better
    sys.stdout.write(f"{best}\n")


main()
