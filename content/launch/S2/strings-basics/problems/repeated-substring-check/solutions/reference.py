import sys


def repeats_with(s, p):
    # True if s is its first p characters written again and again:
    # box i must hold the same character as box i % p of the first block.
    for i in range(len(s)):
        if s[i] != s[i % p]:
            return False
    return True


def smallest_block(s):
    # Try every block length p that divides n, from the smallest. p = n always works.
    n = len(s)
    for p in range(1, n + 1):
        if n % p == 0:
            ok = repeats_with(s, p)  # viz: try
            if ok:
                return p
    return n


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = smallest_block(s)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
