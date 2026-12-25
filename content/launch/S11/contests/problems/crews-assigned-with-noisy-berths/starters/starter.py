import heapq

MOD = 998244353
WIDTH = 10


def times(a, b):
    packed_a = int.from_bytes(b"".join(v.to_bytes(WIDTH, "little") for v in a), "little")
    packed_b = int.from_bytes(b"".join(v.to_bytes(WIDTH, "little") for v in b), "little")
    size = len(a) + len(b) - 1
    raw = (packed_a * packed_b).to_bytes(size * WIDTH + WIDTH, "little")
    return [int.from_bytes(raw[i * WIDTH:(i + 1) * WIDTH], "little") % MOD for i in range(size)]


def count_plans(m, x, y, t):
    # x and y are the two noisy cabins of each crew. Return the count mod 998244353.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
