import sys

# Bug: a shortcut that looks only at the first digit f of n. All good numbers shorter than n
# count (2 + 4 + ... + 2^(len-1)); of the full length, it counts the 2^(len-1) numbers that
# start with a digit smaller than f, and forgets those that start with f itself. It matches
# both samples, but for n = 45, a = 4, b = 7 it prints 2 and misses 44.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        s = str(n)
        length, f = len(s), int(s[0])
        count = sum(2 ** k for k in range(1, length))
        count += sum(1 for d in (a, b) if d < f) * 2 ** (length - 1)
        out.append(str(count))
    print("\n".join(out))


main()
