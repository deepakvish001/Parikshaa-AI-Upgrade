import sys

out = []


def beats(a, b, s):
    # Rule 2: the higher current strength wins; on equal strength the larger number wins.
    return s[a] > s[b] or (s[a] == s[b] and a > b)


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[0])
    n = 1 << k
    s = [0] + [int(x) for x in data[1:1 + n]]
    alive = list(range(1, n + 1))
    rounds = []
    rnd = 0
    while len(alive) > 1:
        rnd += 1
        nxt = []
        for i in range(0, len(alive), 2):
            a, b = alive[i], alive[i + 1]
            w, l = (a, b) if beats(a, b, s) else (b, a)
            s[w] -= s[l] // 2
            nxt.append(w)                                                      # viz: match
        alive = nxt
        rounds.append(" ".join(map(str, alive)))                               # viz: round
    out.append(f"{alive[0]} {s[alive[0]]}")                                    # viz: answer
    out.extend(rounds)
    sys.stdout.write("\n".join(out) + "\n")


main()
