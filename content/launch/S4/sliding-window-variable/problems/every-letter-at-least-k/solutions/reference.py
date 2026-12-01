import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()
    a = [ord(ch) - 97 for ch in s]   # letters as 0..25
    letters = len(set(a))            # how many different letters the whole string has
    best = 0
    # Pass t: for each r, the longest window ending at r with at most t different letters.
    # A window with exactly t letters, all t of them at least k times, is a good piece.
    for t in range(1, letters + 1):
        cnt = [0] * 26   # viz: pass
        uniq = 0    # letters with count >= 1 in the window
        good = 0    # letters with count >= k in the window
        l = 0
        for r in range(n):
            x = a[r]
            cnt[x] += 1
            if cnt[x] == 1:
                uniq += 1
            if cnt[x] == k:
                good += 1
            while uniq > t:   # too many different letters: shrink from the left
                y = a[l]
                if cnt[y] == k:
                    good -= 1
                cnt[y] -= 1
                if cnt[y] == 0:
                    uniq -= 1
                l += 1
            if uniq == t and good == t and r - l + 1 > best:
                best = r - l + 1   # viz: record
    print(best)


main()
