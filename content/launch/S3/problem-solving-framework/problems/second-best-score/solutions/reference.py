import sys

out = []
NEG = -(10**18)  # below every score: "no score seen yet"


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    best = second = NEG
    c1 = c2 = 0
    # 1 pass. best and second are the 2 highest DIFFERENT scores so far; c1 and c2 count them.
    for k in range(1, n + 1):
        x = int(data[k])
        if x > best:
            second, c2 = best, c1
            best, c1 = x, 1                                                    # viz: new-best
        elif x == best:
            c1 += 1                                                            # viz: tie-best
        elif x > second:
            second, c2 = x, 1                                                  # viz: new-second
        elif x == second:
            c2 += 1                                                            # viz: tie-second
    out.append("NONE" if second == NEG else f"{second} {c2}")                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
