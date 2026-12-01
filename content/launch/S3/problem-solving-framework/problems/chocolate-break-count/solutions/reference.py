import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    # Every break turns 1 piece into 2, so it adds exactly 1 piece. A box starts with
    # k pieces and ends with 1 piece per square, so it always takes (squares - k)
    # breaks: the smallest and the largest number are the same.
    for box in range(1, q + 1):
        k = int(data[pos])
        pos += 1
        need = 0
        for j in range(k):
            r = int(data[pos])
            c = int(data[pos + 1])
            pos += 2
            need += r * c - 1                                                  # viz: piece
        out.append(f"{need} {need}")                                           # viz: box
    sys.stdout.write("\n".join(out) + "\n")


main()
