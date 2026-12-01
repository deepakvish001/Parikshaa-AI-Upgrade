import sys

# Bug: reads "at most 1 swap" as "exactly 1 swap". When s is already the smallest
# string, it still swaps something (the last 2 digits): on 12345 it prints 12354.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    res = []
    for _ in range(t):
        n = int(data[pos])
        s = list(data[pos + 1].decode())
        pos += 2
        goal = sorted(s)
        i = 0
        while i < n and s[i] == goal[i]:
            i += 1
        if i < n:
            j = n - 1
            while s[j] != goal[i]:
                j -= 1
            s[i], s[j] = s[j], s[i]
        elif n >= 2:
            s[-1], s[-2] = s[-2], s[-1]
        res.append("".join(s))
    sys.stdout.write("\n".join(res) + "\n")


main()
