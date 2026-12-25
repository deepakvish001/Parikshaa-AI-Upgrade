import sys


def ticket_board(n, u, k):
    # Return the smallest row as a string, or "-1".
    z = n - u
    blocks = k + 1
    for first, second in (("N", "U"), ("U", "N")):
        n_blocks = (blocks + 1) // 2 if first == "N" else blocks // 2
        u_blocks = blocks - n_blocks
        if n_blocks > z or u_blocks > u or (n_blocks == 0 and z > 0) or (u_blocks == 0 and u > 0):
            continue
        parts = []
        seen_n = seen_u = 0
        for i in range(blocks):
            letter = first if i % 2 == 0 else second
            size = 1
            if letter == "N":
                seen_n += 1
                if seen_n == 1:
                    size = z - n_blocks + 1
            else:
                seen_u += 1
                if seen_u == u_blocks:
                    size = u - u_blocks + 1
            parts.append(letter * size)  # viz: block
        return "".join(parts)
    return "-1"


def main():
    n, u, k = map(int, sys.stdin.read().split())
    print(ticket_board(n, u, k))


main()
