import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    # cnt[r] = how many earlier players have a score change with remainder r (0 <= r < k).
    # k can be 10^9, so a map, not an array of size k.
    cnt = {}
    pairs = 0
    for j in range(n):
        # Python's % is never negative for k > 0: -1 % 4 == 3.
        r = s[j] % k
        # The partner remainder: (r + need) % k == 0. For r = 0 it is 0, not k.
        need = (k - r) % k
        c = cnt.get(need, 0)
        # Count first (pairs with earlier players only), then add this player.
        pairs += c  # viz: count
        cnt[r] = cnt.get(r, 0) + 1
    sys.stdout.write(f"{pairs}\n")


main()
