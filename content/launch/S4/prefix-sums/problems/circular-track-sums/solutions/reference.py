import sys

pre = [0]
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    v = data[2:2 + n]
    # pre[i] = money from stalls 1..i; pre[0] = 0 so that pre[e] - pre[s - 1] works for s = 1 too.
    for i in range(1, n + 1):
        pre.append(pre[i - 1] + int(v[i - 1]))   # viz: pre
    total = pre[n]
    pos = 2 + n
    for _ in range(q):
        s, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        laps, rem = k // n, k % n   # viz: split
        # The partial lap is the stalls s, s + 1, ..., e (rem stalls). Past n it wraps to stall 1.
        e = s + rem - 1
        if e <= n:
            part = pre[e] - pre[s - 1]
        else:
            part = pre[n] - pre[s - 1] + pre[e - n]
        out.append(laps * total + part)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
