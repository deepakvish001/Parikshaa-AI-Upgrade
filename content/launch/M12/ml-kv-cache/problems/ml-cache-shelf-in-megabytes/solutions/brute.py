import sys


def shelf_size(layers, kv_heads, head_size, bits, lengths, room):
    token = 0
    for _ in range(layers):
        keys = kv_heads * head_size * bits
        values = kv_heads * head_size * bits
        token += keys + values
    top = 0
    filled = 0
    for x in lengths:
        if x > top:
            top = x
        filled += x
    reserved = 0
    for _ in lengths:
        reserved += top * token
    one_more = 0
    for _ in lengths:
        one_more += token
    mb = 8 * 1024 * 1024
    left = (room * mb) % one_more
    return reserved / mb, filled * token / mb, (room * mb - left) // one_more


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        layers, heads, size, bits, n, room = data[at:at + 6]
        at += 6
        a, b, c = shelf_size(layers, heads, size, bits, data[at:at + n], room)
        at += n
        print("%.6f %.6f %d" % (a, b, c))


main()
