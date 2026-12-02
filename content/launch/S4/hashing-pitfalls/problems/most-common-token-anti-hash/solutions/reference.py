import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # cnt[x] = how many times tag x was read so far. A dict hashes ints well, even multiples of a prime.
    cnt = {}
    best, best_c = 0, 0
    for i in range(n):
        x = a[i]
        c = cnt.get(x, 0) + 1
        cnt[x] = c  # viz: count
        # A higher count wins; an equal count wins only with a smaller tag.
        if c > best_c or (c == best_c and x < best):
            best, best_c = x, c  # viz: best
    sys.stdout.write(f"{best} {best_c}\n")


main()
