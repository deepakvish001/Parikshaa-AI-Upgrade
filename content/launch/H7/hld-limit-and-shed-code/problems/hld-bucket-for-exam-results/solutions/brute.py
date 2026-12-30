from fractions import Fraction


def level(history, now, size, rate):
    """What the bucket holds at `now`, from the served requests alone."""
    have, last = Fraction(size), 0
    for when, cost in history:
        have = min(Fraction(size), have + (when - last) * rate) - cost
        last = when
    return min(Fraction(size), have + (now - last) * rate)


q = int(input())
size, tokens, seconds = [int(x) for x in input().split()]
rate = Fraction(tokens, seconds)
served = {}
for _ in range(q - 1):
    _, now, user, cost = input().split()
    now, cost = int(now), int(cost)
    history = served.setdefault(user, [])
    if level(history, now, size, rate) >= cost:
        history.append((now, cost))
        print(user, "served")
    else:
        wait = 1
        while level(history, now + wait, size, rate) < cost:
            wait += 1
        print(user, "wait", wait)
