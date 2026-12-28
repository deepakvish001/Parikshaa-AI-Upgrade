import sys
import numpy as np

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


def reals(count, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi for v in row), "a row of numbers in range")
    return row


def road(A, B, X, u):
    """Covariance of the place at time u, and of the speed with the place."""
    place = (1 - u) ** 2 * A + u * (1 - u) * (X + X.T) + u * u * B
    return place, (1 - u) * (X.T - A) + u * (B - X)


def invertible(A, B, X, when):
    for u in np.linspace(0, 1, 101):
        need(np.linalg.eigvalsh(road(A, B, X, u)[0])[0] > 1e-4, "the place on the road has a covariance that can be inverted, " + when)


t = ints(1, 1, 40)[0]
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "d M K q")
    d, M, K, q = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= d <= 8 and 2 <= M <= 400 and M % 2 == 0 and 1 <= K <= 200 and 0 <= q <= 10, "sizes in range")
    reals(d, -100, 100)
    reals(d, -100, 100)
    A, B, X = (np.array([reals(d, -100, 100) for _ in range(d)]) for _ in range(3))
    need(all(np.abs(S - S.T).max() < 1e-9 for S in (A, B)), "covariances are symmetric")
    need(np.linalg.eigvalsh(np.block([[A, X], [X.T, B]]))[0] > -1e-3, "start and end have a joint covariance")
    invertible(A, B, X, "before the repair")
    P, h = np.eye(d), 1 / K

    def pull(Q, u):
        place, mixed = road(A, B, X, u)
        return mixed @ np.linalg.solve(place, Q)

    for k in range(K):
        a = pull(P, k * h)
        b = pull(P + h / 2 * a, k * h + h / 2)
        c = pull(P + h / 2 * b, k * h + h / 2)
        P = P + h / 6 * (a + 2 * b + 2 * c + pull(P + h * c, k * h + h))
    invertible(A, P @ A @ P.T + q * np.eye(d), A @ P.T, "after the repair")

need(AT == len(DATA), "extra lines at the end")
