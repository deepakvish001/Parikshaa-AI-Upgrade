def parts(done, at):
    """The changes of request number `at`: a list of (account, change)."""
    kind, key, day, *rest = done[at]
    if kind == "pay":
        giver, taker, amount = rest
        fee = 0 if giver == "bank" else amount * RATE // 1000
        return [(giver, -amount), (taker, amount - fee), ("market", fee)]
    paid, amount = rest
    first = next(d for d in done if d[0] == "pay" and d[1] == paid)
    fee = 0 if first[3] == "bank" else first[5] * RATE // 1000
    before = sum(d[4] for d in done[:at] if d[0] == "refund" and d[3] == paid)
    back = fee * (before + amount) // first[5] - fee * before // first[5]
    return [(first[3], amount), (first[4], back - amount), ("market", -back)]


def balance(name):
    return sum(c for change in moves for who, c in change if who == name)


def refusal(new):
    if new[0] == "pay":
        kind, key, day, giver, taker, amount = new
        if giver == "bank":
            return None
        if balance(giver) < amount:
            return "short"
        spent = sum(d[5] for d in done if d[0] == "pay" and d[3] == giver and d[2] == day)
        return "limit" if spent + amount > LIMIT else None
    paid, amount = new[3:]
    first = [d for d in done if d[0] == "pay" and d[1] == paid]
    if not first:
        return "unknown"
    if sum(d[4] for d in done if d[0] == "refund" and d[3] == paid) + amount > first[0][5]:
        return "over"
    taker, change = parts(done + [new], len(done))[1]
    return "short" if balance(taker) + change < 0 else None


q = int(input())
LIMIT, RATE = map(int, input().split())
done, moves = [], []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "check":
        print("total", sum(c for change in moves for _, c in change))
    elif w[0] == "balance":
        print(w[1], balance(w[1]))
    elif w[0] == "page":
        day = int(w[2])
        start, lines = 0, []
        for d, change in zip(done, moves):
            for who, c in change:
                if who == w[1] and c != 0:
                    if d[2] < day:
                        start += c
                    elif d[2] == day:
                        lines.append(f"{d[1]}:{c:+d}")
        print(w[1], start, *lines)
    else:
        new = (w[0], w[1], int(w[2]), *w[3:-1], int(w[-1]))
        old = [d for d in done if d[1] == new[1]]
        if old:
            same = old[0][0] == new[0] and old[0][3:] == new[3:]
            print(new[1], "done" if same else "clash")
            continue
        why = refusal(new)
        if why is None:
            done.append(new)
            moves.append(parts(done, len(done) - 1))
        print(new[1], why or "done")
