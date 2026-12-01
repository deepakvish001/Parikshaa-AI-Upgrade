import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    badges = [int(x) for x in data[1:1 + n]]
    # Badges go up to 10^9, too big for an array index, so a dict maps badge -> times seen.
    seen = {}
    for i in range(n):
        b = badges[i]
        seen[b] = seen.get(b, 0) + 1  # viz: count
    # Every count is at most n, so n + 1 is larger than any real count.
    best = 0
    best_count = n + 1
    for b, c in seen.items():
        # Fewer times wins; on equal times the smaller badge wins.
        if c < best_count or (c == best_count and b < best):
            best = b
            best_count = c  # viz: better
    sys.stdout.write(f"{best} {best_count}\n")


main()
