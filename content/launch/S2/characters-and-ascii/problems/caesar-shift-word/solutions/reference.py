import sys


def shift_word(s, k):
    # Every letter moves k places forward; after 'z' we start again at 'a'.
    shift = k % 26
    res = []
    for c in s:
        pos = ord(c) - ord("a")
        new_pos = (pos + shift) % 26
        res.append(chr(ord("a") + new_pos))  # viz: shift
    return "".join(res)


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    k = int(data[1])
    sys.stdout.write(shift_word(s, k) + "\n")


main()
