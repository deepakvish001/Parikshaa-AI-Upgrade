import sys

# Bug: "flip k zeros next to the longest run of 1s": answer = longest run + k, at most n.
# The flipped zeros need not touch 1 run only: in 0101010 with k = 2 the best stretch
# 10101 joins 3 runs and has length 5, but this prints 1 + 2 = 3.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        s = data[pos + 2].decode()
        pos += 3
        run = longest = 0
        for c in s:
            run = run + 1 if c == "1" else 0
            longest = max(longest, run)
        out.append(str(min(n, longest + k)))
    print("\n".join(out))


main()
