import sys

# Bug: correct, but slow. It turns the whole board once for every command: up to
# 200000 turns of a 500 x 500 board, about 5 * 10^10 cell moves.
def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    g = data[3:3 + n]
    for c in data[3 + n]:
        if c == "R":
            g = ["".join(col) for col in zip(*g[::-1])]
        else:
            g = ["".join(col) for col in zip(*g)][::-1]
    sys.stdout.write("\n".join(g) + "\n")


main()
