import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    shelf = [int(t) for t in data[2:2 + n]]
    pos = 2 + n
    for _ in range(q):
        op = data[pos]
        if op == b"rev":
            l, r = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            shelf[l - 1:r] = shelf[l - 1:r][::-1]                                  # viz: rev
        else:
            k = int(data[pos + 1]) % n
            pos += 2
            # A left rotation by k is "the part from k on, then the first k books".
            # A right rotation by k is a left rotation by n - k.
            if op == b"rotl":
                shelf = shelf[k:] + shelf[:k]                                      # viz: rotl
            else:
                shelf = shelf[n - k:] + shelf[:n - k]                              # viz: rotr
    sys.stdout.write(" ".join(map(str, shelf)) + "\n")


main()
