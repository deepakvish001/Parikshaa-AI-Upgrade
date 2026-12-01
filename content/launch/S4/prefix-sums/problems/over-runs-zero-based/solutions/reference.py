import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # runs[0..n-1]: over 0 is the first over, exactly as the app stores it.
    runs = [int(x) for x in data[2:2 + n]]
    # pre[k] = runs of the first k overs, that is overs 0..k-1; pre[0] = 0.
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + runs[i]   # viz: build
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # overs l..r = the first r + 1 overs minus the first l overs
        total = pre[r + 1] - pre[l]
        out.append(total)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
