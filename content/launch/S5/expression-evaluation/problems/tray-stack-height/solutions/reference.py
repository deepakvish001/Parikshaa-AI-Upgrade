import sys

OPS = "+-*/"


def slots_needed(s):
    # We never need the values themselves: only how many are on the stack.
    height = 0
    best = 0
    for c in s:
        if c in OPS:
            if height < 2:
                return -1  # viz: bad
            # The operator pops two values and pushes one result.
            height -= 1
        else:
            height += 1
            best = max(best, height)  # viz: push
    if height != 1:
        return -1  # viz: bad
    result = best  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        r = slots_needed(data[1 + q])
        out.append("INVALID" if r == -1 else str(r))
    sys.stdout.write("\n".join(out) + "\n")


main()
