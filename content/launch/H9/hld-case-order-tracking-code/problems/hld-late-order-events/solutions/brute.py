KINDS = ["placed", "accepted", "cooked", "picked", "delivered", "cancelled"]


def may_follow(before, kind):
    if kind == "cancelled":
        return before in KINDS[:3]
    return before == (["none"] + KINDS)[KINDS.index(kind)]


def story(taken, order):
    """The events that count, found one after the other by searching all of them."""
    mine = [(at, KINDS.index(kind), id) for id, o, kind, at in taken if o == order]
    chain, before = [], "none"
    while True:
        later = [e for e in mine if (not chain or e > chain[-1]) and may_follow(before, KINDS[e[1]])]
        if not later:
            break
        chain.append(min(later))
        before = KINDS[chain[-1][1]]
    rest = sorted(e for e in mine if e not in chain)
    return before, chain, [e[2] for e in rest]


q = int(input())
wait, limit = map(int, input().split())
taken, arrived = [], []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "event":
        now, id, order, at = int(w[1]), int(w[2]), int(w[3]), int(w[5])
        if id in arrived:
            print(id, "repeat")
            continue
        arrived.append(id)
        last, chain, _rest = story(taken, order)
        if last in ("delivered", "cancelled") and now >= chain[-1][0] + wait:
            print(id, "closed")
        else:
            taken.append((id, order, w[4], at))
            print(id, "taken")
    else:
        last, chain, rest = story(taken, int(w[1]))
        refund = "no"
        if last == "cancelled":
            refund = "full"
        elif last == "delivered" and chain[4][0] - chain[2][0] > limit:
            refund = "cold"
        print("order", w[1], last, refund, *(rest or ["-"]))
