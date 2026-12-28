import sys
import numpy as np


def shelf_size(layers, kv_heads, head_size, bits, lengths, room):
    token = 2 * layers * kv_heads * head_size * bits
    n = len(lengths)
    mb = 8 * 2 ** 20
    each = lengths.astype(np.int32) * np.int32(token)
    reserved = n * int(each.max()) / mb
    used = int(each.sum()) / mb
    longest = room * mb // (n * token)
    return reserved, used, longest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        layers, heads, size, bits, n, room = (int(x) for x in data[at:at + 6])
        at += 6
        lengths = np.array(data[at:at + n], dtype=np.int64)
        at += n
        reserved, used, longest = shelf_size(layers, heads, size, bits, lengths, room)
        print("%.6f %.6f %d" % (reserved, used, longest))


main()
