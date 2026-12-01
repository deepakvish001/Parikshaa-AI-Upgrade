import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # cnt[v] = how many innings scored exactly v runs, but every score above n is put in
    # cnt[n]: the level can never pass n, so a score of 500 helps exactly like a score of n.
    cnt = [0] * (n + 1)
    for x in data[1:1 + n]:
        cnt[min(int(x), n)] += 1
    atleast = 0  # viz: counted
    ans = 0
    # Walk h down from n. atleast = how many scores are >= h. The first h that works is the largest.
    for h in range(n, 0, -1):
        atleast += cnt[h]  # viz: add
        if atleast >= h:
            ans = h  # viz: found
            break
    sys.stdout.write(f"{ans}\n")


main()
