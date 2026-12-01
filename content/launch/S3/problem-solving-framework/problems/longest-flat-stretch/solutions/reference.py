import sys


def longest_flat(h):
    n = len(h)
    best_len, best_start = 0, 0
    run_start = 0
    # i == n acts as a wall after the last point, so the last stretch is closed too.
    for i in range(1, n + 1):
        if i == n or h[i] != h[i - 1]:
            run_len = i - run_start                          # viz: close
            if run_len > best_len:
                best_len, best_start = run_len, run_start    # viz: better
            run_start = i                                    # viz: open
    return best_len, best_start + 1


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))
    length, start = longest_flat(h)
    sys.stdout.write(f"{length} {start}\n")


main()
