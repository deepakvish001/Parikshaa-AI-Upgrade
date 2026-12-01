import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    s = data[2].decode()
    code = {"S": 0, "R": 1, "G": 2, "M": 3}   # 2 bits per note
    mask = (1 << (2 * L)) - 1   # keeps the last L notes: 2 * L bits
    key = 0
    seen = set()    # keys of the phrases met once or more
    twice = set()   # keys of the phrases met at least twice
    for i in range(n):
        key = ((key << 2) | code[s[i]]) & mask   # slide: add note i, drop note i - L
        if i >= L - 1:   # the window s[i - L + 1 .. i] is full
            if key in seen:
                twice.add(key)   # viz: again
            else:
                seen.add(key)   # viz: new
    print(len(twice))


main()
