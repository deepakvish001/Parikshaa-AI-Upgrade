import sys


def letters_to_delete(a, b):
    # One box per letter: + for every letter of a, - for every letter of b.
    cnt = [0] * 26
    for c in a:
        cnt[ord(c) - ord("a")] += 1
    for c in b:
        cnt[ord(c) - ord("a")] -= 1
    # A box with value v means |v| copies of that letter have no partner: they must be deleted.
    total = 0
    for k in range(26):
        d = abs(cnt[k])
        if d > 0:
            total += d  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(str(letters_to_delete(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
