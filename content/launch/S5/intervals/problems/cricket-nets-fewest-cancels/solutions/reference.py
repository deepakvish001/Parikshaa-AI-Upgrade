import sys


def fewest_cancels(bookings):
    # bookings: list of (l, r); a session uses the net during [l, r), so a session may start when another ends.
    # Greedy by end: keep the session that frees the net earliest, cancel what clashes with the kept ones.
    bookings.sort(key=lambda b: b[1])
    free_at = 0  # the net is free from this minute on (every l is at least 0)
    cancelled = 0
    for l, r in bookings:
        if l >= free_at:
            # No clash with the last kept session (it ended at free_at <= l): keep this one.
            free_at = r  # viz: keep
        else:
            # Starts before the net is free: it clashes with a kept session that ends no later. Cancel it.
            cancelled += 1  # viz: cancel
    return cancelled


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        bookings = []
        for _ in range(n):
            bookings.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        out.append(str(fewest_cancels(bookings)))
    sys.stdout.write("\n".join(out) + "\n")


main()
