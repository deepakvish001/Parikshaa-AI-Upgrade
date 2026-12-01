import sys


def main():
    data = sys.stdin.read().split()
    t, p = data[0], data[1]
    n = len(t)
    # need[x] = how many more copies of letter x the window still needs.
    # It goes below 0 when the window holds extra copies of x.
    need = {}
    for x in p:
        need[x] = need.get(x, 0) + 1
    missing = len(p)  # letters of p, repeats counted, that the window does not cover yet
    best_len = n + 1  # n + 1 means "no window found yet"
    best_l = 0
    l = 0
    for r in range(n):
        x = t[r]
        if need.get(x, 0) > 0:
            missing -= 1
        need[x] = need.get(x, 0) - 1
        # While t[l..r] covers p, it is a candidate. Shrink it from the left until it breaks.
        while missing == 0:
            if r - l + 1 < best_len:
                best_len = r - l + 1
                best_l = l  # viz: better
            y = t[l]
            need[y] += 1
            if need[y] > 0:
                missing += 1  # viz: broken
            l += 1
    if best_len > n:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(t[best_l:best_l + best_len] + "\n")


main()
