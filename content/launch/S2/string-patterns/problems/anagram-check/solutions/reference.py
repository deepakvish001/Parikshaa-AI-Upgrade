import sys


def is_anagram(a, b):
    # Different lengths can never be anagrams.
    if len(a) != len(b):
        return False
    # One box per letter: + for every letter of a, - for every letter of b.
    cnt = [0] * 26
    for c in a:
        pos = ord(c) - ord("a")
        cnt[pos] += 1  # viz: up
    for c in b:
        pos = ord(c) - ord("a")
        cnt[pos] -= 1  # viz: down
    # Anagrams exactly when every box is back to 0.
    for k in range(26):
        if cnt[k] != 0:
            return False
    return True


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append("YES" if is_anagram(a, b) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
