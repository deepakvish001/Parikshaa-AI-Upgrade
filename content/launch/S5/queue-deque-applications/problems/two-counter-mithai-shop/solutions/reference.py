import sys
from collections import deque

# qa and qb hold the finish times of the people at counters A and B, first in line at the left.
qa = deque()
qb = deque()


def pick_counter(a):
    # Everyone whose packing ends at time a or earlier has left before the new customer looks.
    for q in (qa, qb):
        while q and q[0] <= a:
            q.popleft()  # viz: leave
    # Fewer people wins; a tie goes to counter A.
    return 0 if len(qa) <= len(qb) else 1


def join_counter(c, a, s):
    q = qa if c == 0 else qb
    # Packing starts when the customer arrives or when the last person there is done, whichever is later.
    start = max(a, q[-1]) if q else a
    finish = start + s
    q.append(finish)  # viz: join
    return finish


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    out = []
    for i in range(n):
        a, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        c = pick_counter(a)
        finish = join_counter(c, a, s)
        out.append("AB"[c] + " " + str(finish))
    sys.stdout.write("\n".join(out) + "\n")


main()
