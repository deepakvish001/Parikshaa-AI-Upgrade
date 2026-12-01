import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    cnt = {}
    for i in range(n):
        x = a[i]
        cnt[x] = cnt.get(x, 0) + 1
        if i >= k:
            y = a[i - k]
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]   # viz: drop
        if i >= k - 1:
            out.append(len(cnt))   # viz: answer
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
