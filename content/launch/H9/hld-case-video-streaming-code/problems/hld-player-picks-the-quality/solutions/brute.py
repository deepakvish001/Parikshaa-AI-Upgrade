def choose(now, top, rates, length, low, high, calm, pieces, picks):
    """pieces: (asked, arrived, kbits); picks: (answer, counted) of all picks before."""
    if not pieces:
        return 0, False
    end = 0
    for asked, arrived, kbits in pieces:
        end = max(end, arrived) + length
    left = max(0, end - now)
    if left < low:
        return 0, False
    tail = pieces[-3:]
    speed = sum(p[2] for p in tail) * 1000 // sum(p[1] - p[0] for p in tail)
    goal = max([q for q in range(top + 1) if 5 * rates[q] <= 4 * speed], default=0)
    last = picks[-1][0]
    if goal > last:
        run = 0
        for answer, counted in reversed(picks):
            if not counted:
                break
            run += 1
        if run % calm == calm - 1:
            return last + 1, True
        return last, True
    if goal < last and left >= high and last <= top:
        return last, False
    return goal, False


def main():
    q = int(input())
    secs, low, high, calm = map(int, input().split())
    rates = list(map(int, input().split()))
    lines = [input().split() for _ in range(q - 2)]
    net = [(int(a), int(b)) for w, a, b in lines if w == "net"]
    now, pieces, picks = 0, [], []
    for word, wait, top in lines:
        if word == "net":
            continue
        now += int(wait)
        answer = choose(now, int(top), rates, secs * 1000, low, high, calm, pieces, picks)
        print(now, answer[0])
        picks.append(answer)
        kbits = rates[answer[0]] * secs
        bits, t = kbits * 1000, now
        for i, (at, kbps) in enumerate(net):
            stop = net[i + 1][0] if i + 1 < len(net) else None
            if stop is not None and stop <= t:
                continue
            if stop is None or bits <= (stop - t) * kbps:
                t += -(-bits // kbps)
                break
            bits -= (stop - t) * kbps
            t = stop
        pieces.append((now, t, kbits))
        now = t


main()
