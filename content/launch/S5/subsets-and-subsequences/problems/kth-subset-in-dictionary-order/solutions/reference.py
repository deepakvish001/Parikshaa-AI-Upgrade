import sys

sys.setrecursionlimit(10000)


def kth_list(lo, n, k, out):
    # Leap of faith: out gets the k-th list (in dictionary order) among the non-empty
    # increasing lists made of the numbers lo..n.
    # The lists that start with j are [j] and then j followed by a list from j+1..n:
    # 1 + (2^(n - j) - 1) = 2^(n - j) lists. Skip whole blocks until k falls inside one.
    j = lo
    block = 1 << (n - j)
    while k > block:
        k -= block  # viz: skip
        j += 1
        block = 1 << (n - j)
    out.append(j)  # viz: take
    # Inside the block of j, the first list is [j] alone (a prefix comes before its extensions).
    if k == 1:
        return  # viz: stop
    # Otherwise skip [j] and find list k - 1 among the lists made of j+1..n.
    kth_list(j + 1, n, k - 1, out)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    lines = []
    for q in range(t):
        n = int(data[1 + 2 * q])
        k = int(data[2 + 2 * q])
        out = []
        kth_list(1, n, k, out)
        lines.append(" ".join(map(str, out)))
    sys.stdout.write("\n".join(lines) + "\n")


main()
