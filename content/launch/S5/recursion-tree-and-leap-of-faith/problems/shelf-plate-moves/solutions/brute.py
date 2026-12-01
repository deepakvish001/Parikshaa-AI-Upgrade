import sys

# Brute force: no recursion. An explicit stack of jobs does the same work by hand.
# A job ("move", n, src, dst, via) means "move n plates"; ("one", n, src, dst) means "move plate n now".
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + 3 * q])
    src = data[2 + 3 * q]
    dst = data[3 + 3 * q]
    via = "ABC".replace(src, "").replace(dst, "")
    shelves = {"A": [], "B": [], "C": []}
    shelves[src] = list(range(n, 0, -1))  # bottom first: n, n - 1, ..., 1
    moves = []
    stack = [("move", n, src, dst, via)]
    while stack:
        job = stack.pop()
        if job[0] == "one":
            _, k, a, b = job
            plate = shelves[a].pop()
            assert plate == k and (not shelves[b] or shelves[b][-1] > plate)
            shelves[b].append(plate)
            moves.append(f"plate {k}: {a} -> {b}")
            continue
        _, k, a, b, c = job
        if k == 0:
            continue
        # Pushed in reverse order, so they run as: k - 1 to c, plate k to b, k - 1 to b.
        stack.append(("move", k - 1, c, b, a))
        stack.append(("one", k, a, b))
        stack.append(("move", k - 1, a, c, b))
    assert shelves[dst] == list(range(n, 0, -1))
    out.append(str(len(moves)))
    out.extend(moves)
print("\n".join(out))
