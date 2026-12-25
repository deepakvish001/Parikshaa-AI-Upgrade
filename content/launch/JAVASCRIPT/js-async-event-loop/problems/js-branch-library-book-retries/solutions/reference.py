import sys


def main():
    t = sys.stdin.read().split()
    q, tries, limit, gap = map(int, t[:4])
    p = 4
    for i in range(1, q + 1):
        plan = [(t[p + 2 * j], int(t[p + 2 * j + 1])) for j in range(tries)]
        p += 2 * tries
        now = 0
        asks, cancels = [], []
        result = None
        k = 1
        while result is None:
            how, d = plan[k - 1]
            asks.append(str(now))
            if how == "never" or d > limit:
                now += limit
                cancels.append(str(k))
                reason = "late"
            else:
                now += d
                reason = how
            if reason == "ok":
                result = f"ok {i * 100 + k}"
            elif reason == "gone" or k == tries:
                result = f"fail {reason}"
            else:
                now += gap * k
                k += 1
        print(f"{result} at {now} ; asks {','.join(asks)} ; cancels {','.join(cancels) or '-'} ; timers 0")


main()
