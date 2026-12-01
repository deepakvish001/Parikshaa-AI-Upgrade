import sys

# Checklist for 1 night: (1) count the trays, (2) take 1 laddoo from every tray, (3) remove the
# trays that became empty, (4) put the taken laddoos, as many as the count from step 1, on 1 new
# tray. The state is the multiset of tray sizes; we keep it as a tuple sorted from big to small,
# so 2 equal multisets are equal tuples. The total never changes, so there are finitely many
# states and the nights must repeat. first[state] = the night a state was first seen; when a
# state comes back, the nights from first[state] on repeat with length lam.
out = []


def next_night(trays):
    count = len(trays)
    new = [t - 1 for t in trays if t > 1]
    new.append(count)
    new.sort(reverse=True)
    return tuple(new)


def after(trays, k):
    first = {}
    states = []
    state = tuple(sorted(trays, reverse=True))
    while len(states) <= k and state not in first:
        first[state] = len(states)
        states.append(state)                                    # viz: night
        state = next_night(state)
    if k < len(states):
        return states[k]
    mu = first[state]
    lam = len(states) - mu
    idx = mu + (k - mu) % lam                                   # viz: jump
    return states[idx]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        trays = [int(v) for v in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        out.append(" ".join(map(str, after(trays, k))))
    sys.stdout.write("\n".join(out) + "\n")


main()
