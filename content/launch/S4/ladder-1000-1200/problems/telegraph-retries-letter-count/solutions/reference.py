import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        s = data[pos + 2].decode()
        p = data[pos + 3:pos + 3 + m]
        pos += 3 + m
        # stop[k] = how many failed tries stop exactly after letter k (1-based).
        stop = [0] * (n + 1)
        total = [0] * 26  # taps of a, b, ..., z, filled below
        for x in p:
            k = int(x)
            stop[k] += 1  # viz: stop
        # Letter k is tapped once in the final full try, plus once in every failed try that
        # reaches it, that is every try with p >= k. Walk from the end so "run" counts them.
        run = 1
        for k in range(n, 0, -1):
            run += stop[k]
            total[ord(s[k - 1]) - 97] += run  # viz: letter
        out.append(" ".join(map(str, total)))
    sys.stdout.write("\n".join(out) + "\n")


main()
