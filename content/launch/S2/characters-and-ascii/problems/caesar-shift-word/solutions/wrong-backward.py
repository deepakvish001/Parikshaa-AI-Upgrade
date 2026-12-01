import sys


# Wrong: moves every letter k places backward instead of forward.
def shift_word(s, k):
    shift = k % 26
    res = []
    for c in s:
        pos = ord(c) - ord("a")
        res.append(chr(ord("a") + (pos - shift) % 26))
    return "".join(res)


data = sys.stdin.read().split()
print(shift_word(data[0], int(data[1])))
