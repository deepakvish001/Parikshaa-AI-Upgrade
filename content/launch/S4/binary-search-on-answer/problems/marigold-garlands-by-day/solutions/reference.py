import sys


def garlands_by(b, k, m, day):
    # Greedy check: walk the row and keep the run of open flowers next to each other.
    # Every time the run reaches k, tie a garland and start a new run. Stop at m garlands.
    made = 0
    run = 0
    for v in b:
        if v <= day:
            run += 1
            if run == k:
                made += 1
                run = 0
                if made == m:
                    break
        else:
            run = 0
    return made


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    b = [int(v) for v in data[3:3 + n]]
    if m * k > n:   # not enough plants even when every flower is open
        print(-1)
        return
    # First true: the smallest day on which m garlands can be made.
    lo, hi = min(b), max(b)
    ans = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        made = garlands_by(b, k, m, mid)
        if made >= m:
            ans = mid  # viz: works
            hi = mid - 1
        else:
            lo = mid + 1  # viz: fails
    print(ans)  # viz: answer


main()
