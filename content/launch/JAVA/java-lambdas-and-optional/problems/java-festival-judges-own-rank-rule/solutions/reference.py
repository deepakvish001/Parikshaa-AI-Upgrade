import sys


def main():
    d = sys.stdin.read().split()
    m, q = int(d[0]), int(d[1])
    rules = d[2:5]
    at = {"c": 0, "m": 1, "k": 2}
    best = {}
    out = []
    pos = 5
    for no in range(1, q + 1):
        s = d[pos]
        vals = [int(x) for x in d[pos + 1:pos + 4]]
        pos += 4
        score = tuple(vals[at[r[1]]] * (1 if r[0] == "+" else -1) for r in rules)
        if s not in best or score > best[s][0]:
            best[s] = (score, no)
        out.append(str(best[s][1]))
    print("\n".join(out))


main()
