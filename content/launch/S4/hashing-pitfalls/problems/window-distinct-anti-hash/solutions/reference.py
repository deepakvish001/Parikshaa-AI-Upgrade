import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, w = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # cnt[x] = how many times card x is in the current window; a key with count 0 is removed,
    # so len(cnt) is the number of different cards. A dict hashes these ints well.
    cnt = {}
    out = []
    for i in range(n):
        x = a[i]
        cnt[x] = cnt.get(x, 0) + 1
        if i >= w:
            y = a[i - w]   # the entry that just left the window
            if cnt[y] == 1:
                del cnt[y]  # viz: drop
            else:
                cnt[y] -= 1
        if i >= w - 1:
            out.append(len(cnt))  # viz: window
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
