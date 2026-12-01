import sys

# Bug: counts every moment a tie is broken, without asking who breaks it. When the same
# counter takes the lead back after a tie (B, tie, B) nothing changed, but this counts 1.
# On sample 1, test 2 (BABAB) it prints 2 instead of 0.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        diff = 0
        changes = 0
        for i in range(n):
            before = diff
            diff += 1 if s[i] == "A" else -1
            if i > 0 and before == 0 and diff != 0:
                changes += 1
        out.append(str(changes))
    print("\n".join(out))


main()
