import sys


def letter_masks(rule):
    letters = "abcdefghijklmnopqrstuvwxyz"
    size = len(rule)
    rows = {ch: bytearray(b"0") * size for ch in letters}
    for i, allowed in enumerate(rule):
        for ch in allowed:
            rows[ch][size - 1 - i] = ord("1")
    return {ch: int(rows[ch].decode(), 2) for ch in letters}


def find_scams(k, rule, s):
    masks = letter_masks(rule)
    m = len(rule)
    top = 1 << (m - 1)
    state = [0] * (k + 1)
    count, first = 0, 0
    for t, ch in enumerate(s):
        accept = masks[ch]
        spent = 0
        for j in range(k + 1):
            old = state[j]
            shifted = (old << 1) | 1
            state[j] = (shifted & accept) | spent  # viz: update
            spent = shifted
        if state[k] & top and not (k and state[k - 1] & top):
            count += 1
            if first == 0:
                first = t - m + 2
    return count, first


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    print(*find_scams(k, data[2:2 + m], data[2 + m]))


main()
