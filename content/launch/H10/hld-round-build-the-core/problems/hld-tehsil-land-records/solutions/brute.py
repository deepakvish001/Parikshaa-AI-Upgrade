q = int(input())
N, copies = map(int, input().split())
journal = []           # (node, doc, version): a copy that was kept
texts = {0: None}      # version: text
dead, waiting = set(), {}
heard = {}
count = 0


def holds(node, doc):
    return max([v for n, d, v in journal if (n, d) == (node, doc)], default=0)


def keep(node, doc, version):
    """Tries one copy; says whether the node confirmed it."""
    if node in dead:
        return False
    fate = waiting.pop(node, None)
    if fate != "before":
        journal.append((node, doc, version))
    if fate:
        dead.add(node)
    return not fate


def look_up(doc):
    """The agreed version, or None."""
    up = {n: holds(n, doc) for n in homes(doc) if n not in dead}
    if 2 * len(up) < copies:
        return None
    best = max(up.values())
    if best == 0:
        return 0
    sure = [v == best or keep(n, doc, best) for n, v in up.items()]
    return best if 2 * sum(sure) > copies else None


def homes(doc):
    start = sum(map(ord, doc))
    return {(start + i) % N for i in range(copies)}


for _ in range(q - 1):
    w = input().split()
    if w[0] == "die":
        dead.add(int(w[1]))
    elif w[0] in ("before", "after"):
        waiting[int(w[1])] = w[0]
    elif w[0] == "back":
        dead.discard(int(w[1]))
        waiting.pop(int(w[1]), None)
    elif w[0] == "look":
        for n in range(N):
            docs = sorted({d for m, d, v in journal if m == n})
            print(n, "dead" if n in dead else "alive", *(f"{d}={holds(n, d)}" for d in docs))
    else:
        doc, found = w[2], look_up(w[2])
        who = (w[1], doc)
        if found is None:
            print(doc, "unavailable")
        elif w[0] == "read":
            heard[who] = found
            print(doc, found, texts[found] or "-")
        elif found != heard.get(who, 0):
            heard[who] = found
            print(doc, "conflict", found)
        else:
            count += 1
            texts[count] = None if w[3] == "-" else w[3]
            if 2 * sum([keep(n, doc, count) for n in homes(doc)]) > copies:
                heard[who] = count
                print(doc, "saved", count)
            else:
                print(doc, "unsure", count)
