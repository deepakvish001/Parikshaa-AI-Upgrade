import sys
import math


def recession(U):
    """A w with u.w >= 0 for all rows and > 0 for one, or None. Whole numbers only."""
    for a, b in U:
        for w in ((a, b), (-b, a), (b, -a)):
            dots = [w[0] * p + w[1] * q for p, q in U]
            if min(dots) >= 0 and max(dots) > 0:
                return w
    return None


def soft(z):
    return z + math.log1p(math.exp(-z)) if z > 0 else math.log1p(math.exp(z))


def lowest(U):
    """Newton's jumps with halving; a pinch on the diagonal keeps the system solvable when all rows lie on one line."""
    size = float(max(max(abs(a), abs(b)) for a, b in U))
    U = [(a / size, b / size) for a, b in U]
    s = t = 0.0
    now = sum(math.log(2) for _ in U)
    for _ in range(300):
        g = h = 0.0
        A = B = C = 0.0
        for a, b in U:
            z = a * s + b * t
            q = math.exp(-z) / (1 + math.exp(-z)) if z > 0 else 1 / (1 + math.exp(z))
            r = q * (1 - q)
            g -= q * a
            h -= q * b
            A += r * a * a
            B += r * a * b
            C += r * b * b
        pinch = 1e-13 * (A + C)
        A += pinch
        C += pinch
        det = A * C - B * B
        x, y = (C * g - B * h) / det, (A * h - B * g) / det
        moved = False
        for _ in range(60):
            new = sum(soft(-(a * (s - x) + b * (t - y))) for a, b in U)
            if new < now:
                s, t, now, moved = s - x, t - y, new, True
                break
            x, y = x / 2, y / 2
        if not moved:
            break
    return now


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        U, flat = [], 0.0
        for _ in range(n):
            a, b = int(data[at]), int(data[at + 1])
            if data[at + 2] == "0":
                a, b = -a, -b
            at += 3
            if a == 0 and b == 0:
                flat += math.log(2)
            else:
                U.append((a, b))
        word = "one"
        a, b = U[0] if U else (0, 0)
        if all(a * q == b * p for p, q in U):
            word = "many"
        while U:
            w = recession(U)
            if w is None:
                break
            word = "never"
            U = [(p, q) for p, q in U if w[0] * p + w[1] * q == 0]
        print("%s %.9f" % (word, flat + (lowest(U) if U else 0.0)))


main()
