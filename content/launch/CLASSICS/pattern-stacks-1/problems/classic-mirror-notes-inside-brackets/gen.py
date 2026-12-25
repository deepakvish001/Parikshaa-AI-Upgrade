import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]


def letters(k, alphabet="abcdefghijklmnopqrstuvwxyz"):
    return "".join(rng.choice(alphabet) for _ in range(k))


def mixed(length, p):
    text, depth = [], 0
    while len(text) + depth < length:
        roll = rng.random()
        room = len(text) + depth + 2 <= length
        if roll < p and room:
            text.append("(")
            depth += 1
        elif roll < 2 * p and depth:
            text.append(")")
            depth -= 1
        else:
            text.append(rng.choice("abc"))
    text += ")" * depth
    if not any(c.isalpha() for c in text):
        text = ["a"]
    return "".join(text)


if kind == "mixed":
    print(mixed(n, 0.25))
elif kind == "brackets":
    print(mixed(n, 0.45))
elif kind == "letters":
    print(mixed(n, 0.08))
elif kind == "deep":
    k = n // 4
    print("(" * k + letters(n - 2 * k) + ")" * k)
elif kind == "stairs":
    k = n // 4
    left = "".join("(" + rng.choice("abc") for _ in range(k))
    right = "".join(rng.choice("xyz") + ")" for _ in range(k))
    print(left + right)
elif kind == "siblings":
    print("".join("(" + letters(2) + ")" for _ in range(n // 4)))
elif kind == "twotowers":
    k = n // 8
    one = "(" * k + letters(2 * k) + ")" * k
    print(one + "(" * k + letters(2 * k) + ")" * k)
elif kind == "emptypairs":
    k = (n - 1) // 2
    print("()" * (k // 2) + "z" + "()" * (k - k // 2))
elif kind == "hollow":
    k = (n - 1) // 2
    print("(" * k + ")" * k + "q")
elif kind == "plain":
    print(letters(n))
else:
    print("(" + letters(n - 2) + ")")
