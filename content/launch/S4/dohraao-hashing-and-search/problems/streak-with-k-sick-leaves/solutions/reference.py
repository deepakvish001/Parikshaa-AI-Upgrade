import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    d = sorted(set(int(x) for x in data[2:2 + n]))   # present days, sorted, each once
    # The window d[l..r] spans d[r] - d[l] + 1 days; r - l + 1 of them are present, so
    # (d[r] - d[l]) - (r - l) are missing and need a certificate. Keep that at most k.
    # Certificates left over extend the run past its last day, so a window gives (r - l + 1) + k.
    best = 0
    l = 0
    for r in range(len(d)):
        while (d[r] - d[l]) - (r - l) > k:
            l += 1   # viz: shrink
        best = max(best, r - l + 1)   # viz: grow
    sys.stdout.write(f"{best + k}\n")


main()
