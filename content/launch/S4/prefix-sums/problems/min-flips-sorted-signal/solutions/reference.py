import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        # pre[c] = how many '1' are among the first c lights
        pre = [0] * (n + 1)
        for i in range(n):
            pre[i + 1] = pre[i] + (s[i] == "1")
        ones = pre[n]
        best = n
        # cut c: lights 0..c-1 must be 0, lights c..n-1 must be 1; c = 0 and c = n are allowed
        for c in range(n + 1):
            left_ones = pre[c]
            right_zeros = (n - c) - (ones - pre[c])
            cost = left_ones + right_zeros
            best = min(best, cost)   # viz: cut
        out.append(best)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
