import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # left[x] = how many of Riya's stickers with id x are still unused.
    left = {}
    for x in a:
        left[x] = left.get(x, 0) + 1
    pages = 0
    for j in range(m):
        y = b[j]
        if left.get(y, 0) == 0:
            # Riya has no unused copy of this id left: this sticker of Kabir's stays alone.
            continue  # viz: miss
        # Use 1 of Riya's copies for this page, so it cannot be used again.
        left[y] -= 1
        pages += 1  # viz: match
    sys.stdout.write(f"{pages}\n")


main()
