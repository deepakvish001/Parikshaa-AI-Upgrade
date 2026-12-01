import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # bal = (L steps) - (R steps) in the current piece. A piece is balanced exactly when bal is 0.
    bal = 0
    start = 0
    sizes = []
    for i in range(n):
        bal += 1 if s[i] == "L" else -1  # viz: step
        if bal == 0:
            # Cut right after position i: the piece s[start..i] has as many L as R.
            sizes.append(i - start + 1)
            start = i + 1  # viz: cut
    sys.stdout.write(f"{len(sizes)}\n{' '.join(map(str, sizes))}\n")


main()
