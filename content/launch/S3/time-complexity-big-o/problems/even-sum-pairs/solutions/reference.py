import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    even = 0
    odd = 0
    for i in range(n):
        x = int(data[1 + i])
        if x % 2 == 0:
            even += 1              # viz: even
        else:
            odd += 1               # viz: odd
    # Two numbers have an even sum exactly when they have the same parity.
    pairs = even * (even - 1) // 2 + odd * (odd - 1) // 2
    out.append(pairs)              # viz: count
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
