import sys


def find_stops(n, code, nxt, queries):
    # Walk the circle once from stop 1 with the stopping rule "until we are back at 1".
    # order[i] is the i-th stop on the circle; pos[p] is where stop p sits in that order.
    order = []
    pos = [0] * (n + 1)
    p = 1
    while True:
        pos[p] = len(order)
        order.append(p)  # viz: walk
        p = nxt[p]
        if p == 1:
            break
    ans = []
    for a, s, t in queries:
        # t stops of s hops each is s * t hops; only the remainder mod n matters.
        # Python integers never overflow; C++ / Java reduce s and t first.
        moves = (s % n) * (t % n) % n
        end = order[(pos[a] + moves) % n]  # viz: hop
        ans.append(code[end])
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    code = [0] + [int(x) for x in data[1:1 + n]]
    nxt = [0] + [int(x) for x in data[1 + n:1 + 2 * n]]
    q = int(data[1 + 2 * n])
    pos = 2 + 2 * n
    queries = []
    for _ in range(q):
        queries.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    ans = find_stops(n, code, nxt, queries)
    sys.stdout.write("\n".join(map(str, ans)) + "\n")


main()
