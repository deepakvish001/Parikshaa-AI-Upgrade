import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, length, kind = A[0], A[1], A[2], A[3], A[4]
alphabet = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ"
start = rng.randrange(10**6)
x, width, given, out, sent, now = start, length, [], [], [], 0
def messy(code):
    return "".join(rng.choice({"0": "0oO", "1": "1iIlL"}.get(c, c + c.lower())) for c in code)
def some():
    return "".join(rng.choice(alphabet[:size]) for _ in range(rng.choice([width, width, width + 1])))
lives = {"short": [1, 2, 3, 8], "mix": [2, 6, 20, 200], "long": [50, 5000, 10**6]}[kind]
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2, 4])
    p = rng.random()
    if p < 0.1 and sent:
        w = rng.choice(sent[-12:] if rng.random() < 0.7 else sent).split(" ")
        w[1] = str(now)
        out.append(" ".join(w))
    elif p < 0.38:
        k = len(sent) + 1
        sent.append(f"new {now} r{k} b{k} {rng.choice(lives)}")
        out.append(sent[-1])
        code, failed = "", 0
        while code == "" or code in given:
            if code:
                failed += 1
                if failed % 3 == 0:
                    width += 1
            code = ""
            for _ in range(width):
                x = (x * 1103515245 + 12345) % 2**31
                code += alphabet[(x >> 16) % size]
        given.append(code)
    elif p < 0.6:
        k = len(sent) + 1
        code = rng.choice(given) if given and rng.random() < 0.4 else some()
        sent.append(f"name {now} r{k} b{k} {rng.choice(lives)} {messy(code)}")
        out.append(sent[-1])
        if code not in given:
            given.append(code)
    else:
        code = rng.choice(given[-10:] if rng.random() < 0.6 else given) if given and rng.random() < 0.85 else some()
        out.append(f"open {now} {messy(code)}")
print(len(out) + 1)
print(start, size, length)
print("\n".join(out))
