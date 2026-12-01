import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    lamp = [int(ch) for ch in data[2].decode()]   # lamp[i] is lamp i + 1: 1 = on, 0 = off
    # stop[j] = 1 when a press that started at j - k stops covering lamps at lamp j
    stop = [0] * (n + 1)
    cur = 0       # parity of the presses that cover lamp i: 1 means lamp i is flipped
    presses = 0
    for i in range(n):
        cur ^= stop[i]
        now = lamp[i] ^ cur   # viz: look
        if now == 0:
            if i + k > n:
                presses = -1
                break
            presses += 1
            cur ^= 1
            stop[i + k] ^= 1   # viz: press
    print(presses)


main()
