import functools


@functools.lru_cache(maxsize=None)
def solve(order):
    me = order[0]
    other = "T" if me == "N" else "N"
    if other not in order:
        return me
    for j in range(1, len(order)):
        if order[j] == other:
            rest = order[1:j] + order[j + 1:]
            if solve(rest + me) == me:
                return me
    return other


print("Neem" if solve(input().strip()) == "N" else "Teak")
