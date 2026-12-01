import sys

# For every day d from 1 to n, add up both money boxes again from day 1, and stop at the
# first day where Diya has at least as much as Aarav. Slow (n^2), but it follows the words.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        b = [int(x) for x in data[pos + 2 + n:pos + 2 + 2 * n]]
        pos += 2 + 2 * n
        if n > 500:
            sys.exit("brute: n is too big")
        answer = -1
        for d in range(1, n + 1):
            if sum(a[:d]) >= s + sum(b[:d]):
                answer = d
                break
        out.append(str(answer))
    print("\n".join(out))


main()
