import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # One pass: for every code, its count, its first position and its last position (0-based).
    cnt = {}
    first = {}
    last = {}
    for i in range(n):
        x = a[i]
        if x not in first:
            first[x] = i
        last[x] = i
        cnt[x] = cnt.get(x, 0) + 1  # viz: count
    top = max(cnt.values())
    # A span with the top count must hold every copy of some code x with cnt[x] == top,
    # so the shortest one for x runs from first[x] to last[x].
    best_len = n + 1
    best_start = 0
    for x in first:  # dicts keep insertion order: codes in order of their first position
        if cnt[x] == top:
            length = last[x] - first[x] + 1
            if length < best_len:  # strictly shorter: on a tie the earlier start stays
                best_len = length
                best_start = first[x] + 1  # viz: better
    sys.stdout.write(f"{best_len} {best_start}\n")


main()
