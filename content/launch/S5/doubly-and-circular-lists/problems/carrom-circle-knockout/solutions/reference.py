import sys


def knockout_rounds(n, score):
    # Players 1..n sit in a circle: a circular doubly linked list in two arrays.
    # score[p] is player p's score (score[0] is unused).
    nxt = [0] * (n + 1)
    prv = [0] * (n + 1)
    for p in range(1, n + 1):
        nxt[p] = p % n + 1
        prv[p] = (p - 2) % n + 1
    gone = [0] * (n + 1)   # the round in which p left, 0 = still playing
    seen = [0] * (n + 1)   # seen[p] = rnd when p was already checked this round
    alive = n
    cand = list(range(1, n + 1))  # only these players can leave this round
    rnd = 0
    while alive >= 3 and cand:
        rnd += 1
        losers = []
        for p in cand:
            if gone[p] or seen[p] == rnd:
                continue
            seen[p] = rnd
            if score[p] < score[prv[p]] and score[p] < score[nxt[p]]:
                losers.append(p)
        # Two neighbours can never both lose, so unlinking one by one is safe:
        # every loser's prv and nxt are players who stay.
        cand = []
        for p in losers:
            gone[p] = rnd
            left, right = prv[p], nxt[p]
            nxt[left] = right
            prv[right] = left  # viz: out
            alive -= 1
            cand.append(left)
            cand.append(right)
    return gone[1:]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        score = [0] + [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(" ".join(map(str, knockout_rounds(n, score))))
    sys.stdout.write("\n".join(out) + "\n")


main()
