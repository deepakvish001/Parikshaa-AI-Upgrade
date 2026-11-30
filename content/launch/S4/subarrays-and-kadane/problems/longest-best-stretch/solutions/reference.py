import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    # Kadane with lengths. cur, cur_len: the best total of a block that ends today, and the
    # most days such a block can have. Start every value from day 1, never from 0.
    cur, cur_len = p[0], 1
    best, best_len = p[0], 1  # viz: first
    for i in range(1, n):
        x = p[i]
        if cur >= 0:
            # Extend. A running total of exactly 0 loses nothing and keeps the extra days.
            cur += x
            cur_len += 1  # viz: extend
        else:
            cur, cur_len = x, 1  # viz: fresh
        if cur > best or (cur == best and cur_len > best_len):
            best, best_len = cur, cur_len  # viz: better
    sys.stdout.write(f"{best} {best_len}\n")


main()
