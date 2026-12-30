from fractions import Fraction


def estimate(log, shop, now, window):
    start = now - now % window
    old = sum(1 for s, t in log if s == shop and start - window <= t < start)
    new = sum(1 for s, t in log if s == shop and t >= start)
    return Fraction(old * (start + window - now), window) + new


q = int(input())
limit, window = [int(x) for x in input().split()]
log = []
for _ in range(q - 1):
    kind, now, shop = input().split()
    now = int(now)
    level = estimate(log, shop, now, window)
    if kind == "left":
        more = 0
        while level + more + 1 <= limit:
            more += 1
        print(shop, "left", more)
    elif level + 1 <= limit:
        log.append((shop, now))
        print(shop, "served")
    else:
        print(shop, "refused")
