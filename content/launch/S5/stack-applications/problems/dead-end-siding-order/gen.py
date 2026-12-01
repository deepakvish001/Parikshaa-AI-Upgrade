# Args: seed t nlo nhi mode. Prints t departure orders, each a permutation of 1..n.
# Modes:
#   yes      a random order the siding CAN make (random I/O moves are simulated)
#   no       a "yes" order with two coaches swapped, kept only if it becomes impossible
#   rand     a uniformly random permutation (almost always NO for n >= 6)
#   rev      n, n-1, ..., 1 (all in, then all out)
#   burst    a "yes" order made of long runs of I followed by long runs of O
#            (many coaches leave one after another: catches letting only one leave)
#   late     a "no" order where the mistake is near the end (the siding is non-empty
#            only at the very end: catches a missing final check)
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4]
rng = random.Random(seed)


def possible(p):
    st, j = [], 0
    for i in range(1, len(p) + 1):
        st.append(i)
        while st and st[-1] == p[j]:
            st.pop()
            j += 1
    return not st


def yes_order(n, burst=False):
    out, st, nxt = [], [], 1
    while len(out) < n:
        if nxt <= n and (not st or rng.random() < (0.5 if not burst else 0.5)):
            k = rng.randint(1, max(1, n // 4)) if burst else 1
            for _ in range(k):
                if nxt <= n:
                    st.append(nxt)
                    nxt += 1
        else:
            k = rng.randint(1, max(1, len(st))) if burst else 1
            for _ in range(k):
                if st:
                    out.append(st.pop())
    return out


def no_order(n, late=False):
    if n < 3:
        n = 3
    for _ in range(200):
        p = yes_order(n)
        if late:
            i = rng.randint(max(0, n - 4), n - 2)
            j = rng.randint(i + 1, n - 1)
        else:
            i, j = sorted(rng.sample(range(n), 2))
        p[i], p[j] = p[j], p[i]
        if not possible(p):
            return p
    return [3, 1, 2] + list(range(4, n + 1))


print(t)
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "yes":
        p = yes_order(n)
    elif mode == "burst":
        p = yes_order(n, True)
    elif mode == "no":
        p = no_order(n)
    elif mode == "late":
        p = no_order(n, True)
    elif mode == "rev":
        p = list(range(n, 0, -1))
    else:
        p = list(range(1, n + 1))
        rng.shuffle(p)
    print(len(p))
    print(" ".join(map(str, p)))
