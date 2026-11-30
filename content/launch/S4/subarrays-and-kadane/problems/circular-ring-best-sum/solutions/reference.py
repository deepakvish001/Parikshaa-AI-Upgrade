import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]
    # hi = best block that ends at shop i, lo = worst block that ends at shop i
    # best_hi = best straight block so far, best_lo = worst straight block so far
    total = v[0]
    hi = lo = best_hi = best_lo = v[0]
    for i in range(1, n):
        hi = max(v[i], hi + v[i])   # start fresh at shop i, or extend
        lo = min(v[i], lo + v[i])
        best_hi = max(best_hi, hi)
        best_lo = min(best_lo, lo)
        total += v[i]   # viz: shop
    if best_hi < 0:
        ans = best_hi   # every shop loses: total - best_lo would be the empty block
    else:
        ans = max(best_hi, total - best_lo)   # a wrapped block = the ring minus the worst straight block
    sys.stdout.write(str(ans) + "\n")   # viz: pick


main()
