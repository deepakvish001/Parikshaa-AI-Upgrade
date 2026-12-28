import sys


def plan_until_close(P, R, crowd, closing, gamma):
    known = {}

    def ask(s, left):
        """The best total and move at spot s with `left` turns to go."""
        if left == 0:
            return closing[s], None
        if (s, left) not in known:
            turn = len(crowd) - left
            totals = []
            for a in range(len(R[s])):
                x = 0.0
                for s2, chance in enumerate(P[s][a]):
                    if chance > 0:
                        x += chance * ask(s2, left - 1)[0]
                totals.append(crowd[turn] * R[s][a] + gamma * x)
            top = max(totals)
            known[(s, left)] = (top, min(a for a, x in enumerate(totals) if top - x <= 1e-6))
        return known[(s, left)]

    T = len(crowd)
    for left in range(1, T):
        for s in range(len(R)):
            ask(s, left)
    first = [ask(s, T)[0] for s in range(len(R))]
    return first, [[ask(s, T - turn)[1] for s in range(len(R))] for turn in range(T)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, T, gamma = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        crowd = [int(x) for x in data[at:at + T]]
        at += T
        P = []
        for s in range(S):
            P.append([])
            for a in range(A):
                P[s].append([int(x) / 100 for x in data[at:at + S]])
                at += S
        R = []
        for s in range(S):
            R.append([int(x) for x in data[at:at + A]])
            at += A
        closing = [int(x) for x in data[at:at + S]]
        at += S
        first, moves = plan_until_close(P, R, crowd, closing, gamma)
        print(" ".join("%.6f" % (v + 0.0) for v in first))
        for row in moves:
            print(" ".join(str(a) for a in row))


main()
