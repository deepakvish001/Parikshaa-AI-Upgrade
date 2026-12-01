import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(t):
        w, a, b = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        # Seats are numbered from 1, so shift to 0 first, divide, and shift back.
        ra, ca = (a - 1) // w + 1, (a - 1) % w + 1                             # viz: seat-a
        rb, cb = (b - 1) // w + 1, (b - 1) % w + 1                             # viz: seat-b
        out.append(str(abs(ra - rb) + abs(ca - cb)))                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
