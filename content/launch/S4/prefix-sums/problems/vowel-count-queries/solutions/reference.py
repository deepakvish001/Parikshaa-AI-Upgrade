import sys

VOWELS = set("aeiou")


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    s = data[2].decode()
    out = []
    # pre[i] = number of vowels among the first i letters. pre[0] = 0: no letters yet.
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        # The string is 0-based, so letter number i is s[i - 1].
        pre[i] = pre[i - 1] + (1 if s[i - 1] in VOWELS else 0)   # viz: build
    pos = 3
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = pre[r] - pre[l - 1]
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
