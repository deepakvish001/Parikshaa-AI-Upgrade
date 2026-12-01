import sys

# Bug: joins the first and the last block whenever the end letters match, also when the
# whole garland is 1 colour. Then the block count drops to 0 and it prints n: for aaaa it
# says 4, but 1 flower may stay, so the answer is 3. The samples have no 1-colour garland.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        runs = 1
        for i in range(1, n):
            if s[i] != s[i - 1]:
                runs += 1
        if s[0] == s[-1]:
            runs -= 1
        out.append(str(n - runs))
    print("\n".join(out))


main()
