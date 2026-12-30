slips, at_office, closed, late = [], set(), set(), []
plans = {"centre": None, "office": None}


def crash(side):
    """None when this call is safe, else before or after."""
    plan = plans[side]
    if plan is None:
        return None
    plan[1] -= 1
    if plan[1]:
        return None
    plans[side] = None
    return plan[0]


def arrive(slip, back):
    end = crash("office")
    if end != "before":
        at_office.add(slip[0])
    if end is None and back and crash("centre") != "before":
        closed.add(slip[0])


for _ in range(int(input())):
    w = input().split()
    if w[0] == "milk":
        slip = (w[1], w[2], int(w[3]))
        if crash("centre"):
            crash("centre")
        if slip not in slips:
            slips.append(slip)
    elif w[0] == "crash":
        plans[w[1]] = [w[2], int(w[3])]
    elif w[0] == "round":
        for slip in late:
            arrive(slip, True)
        late = []
        for i, slip in enumerate([s for s in slips if s[0] not in closed]):
            fate = w[1][i % len(w[1])]
            for _ in range({"x": 0, "2": 2}.get(fate, 1)):
                arrive(slip, fate != "r")
            if fate == "l":
                late.append(slip)
        print("waiting", len([s for s in slips if s[0] not in closed]))
    else:
        mine = [s for s in slips if s[1] == w[1]]
        print(w[1], sum(s[2] for s in mine), sum(s[2] for s in mine if s[0] in at_office))
