def terms(events):
    """The term after each event: a wake that is no heartbeat adds 1, a message lifts it to its own."""
    out, now = [], 0
    for kind, _, t, _ in events:
        now = now + 1 if kind == "rise" else max(now, t)
        out.append(now)
    return out


def voted(events, me):
    """The first in the present term who got the vote: itself when it rose, or an asker of that term."""
    after = terms(events)
    for (kind, who, t, _), now in zip(events, after):
        if now == after[-1]:
            if kind == "rise":
                return me
            if kind == "ask" and t == now:
                return who
    return None


def role(events, me, n):
    after = terms(events)
    term = after[-1] if after else 0
    rises = [i for i, e in enumerate(events) if e[0] == "rise" and after[i] == term]
    if not rises:
        return "follower"
    voters = {me}
    for kind, who, t, yes in events[rises[0] + 1:]:
        if kind == "crash":
            return "follower"
        if kind == "lead" and t == term and 2 * len(voters) < n:
            return "follower"
        if kind == "vote" and t == term and yes:
            voters.add(who)
    return "leader" if 2 * len(voters) > n else "candidate"


def words(m):
    return " ".join(str(x) if x is not True and x is not False else ("yes" if x else "no") for x in m)


q = int(input())
n = int(input())
past = [[] for _ in range(n)]
wait = []
for _ in range(q - 1):
    kind, x = input().split()
    x = int(x)
    out = []
    if kind in ("wake", "crash"):
        i, head = x, kind
        others = [k for k in range(n) if k != i]
        if kind == "crash":
            past[i].append(("crash", i, 0, None))
        elif role(past[i], i, n) == "leader":
            out = [(k, ("lead", terms(past[i])[-1])) for k in others]
        else:
            past[i].append(("rise", i, 0, None))
            out = [(k, ("ask", terms(past[i])[-1])) for k in others]
    else:
        if not wait:
            print("no message")
            continue
        x %= len(wait)
        source, i, m = wait[x]
        if kind != "copy":
            wait = wait[:x] + wait[x + 1:]
        if kind == "lose":
            print(f"lost {words(m)} from {source} to {i}")
            continue
        head = f"{words(m)} from {source}"
        before = role(past[i], i, n)
        past[i].append((m[0], source, m[1], m[2] if len(m) > 2 else None))
        term = terms(past[i])[-1]
        if m[0] == "ask":
            out = [(source, ("vote", term, m[1] == term and voted(past[i], i) == source))]
        elif m[0] == "lead":
            out = [(source, ("heard", term))]
        elif before == "candidate" and role(past[i], i, n) == "leader":
            out = [(k, ("lead", term)) for k in range(n) if k != i]
    wait += [(i, to, m) for to, m in out]
    term = terms(past[i])[-1] if past[i] else 0
    print(" | ".join([head, f"{i} {role(past[i], i, n)} term {term}"] + [f"to {to}: {words(m)}" for to, m in out]))
