import sys

# Plainly correct, without the sorting argument. All n carts have the same total T, so
# n * T is the sum of all weights: T must be sum / n. Then take any parcel, say the lightest
# one left, and look for a partner of weight T - x among the parcels left. If one is
# missing, no pairing works. O(n^2) with list removal, fine for small tests.
data = sys.stdin.read().split()
n = int(data[0])
w = [int(x) for x in data[1:1 + 2 * n]]
total = sum(w)
if total % n != 0:
    print("NO")
else:
    t = total // n
    left = list(w)
    ok = True
    while left:
        x = min(left)
        left.remove(x)
        if (t - x) in left:
            left.remove(t - x)
        else:
            ok = False
            break
    print(f"YES {t}" if ok else "NO")
