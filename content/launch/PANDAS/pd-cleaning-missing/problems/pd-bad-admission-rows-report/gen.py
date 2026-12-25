import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
W = ["icu", "eye", "child", "burn", "bone", "heart", "skin", "ent"]
def age():
    return rng.choice([str(rng.randint(0, 120)), str(rng.randint(0, 120)), str(rng.randint(121, 999)), "0", "120", "121", "-1", "4.5", "1e2", "ten", "-", "nan"])
def fee():
    return rng.choice([str(rng.randint(0, 99999)), str(rng.randint(0, 99999)), "0", "-5", "2.5", "free", "-"])
def case(n, w, clean):
    wards = rng.sample(W, w)
    print(w)
    print(*wards)
    print(n)
    for _ in range(n):
        if rng.random() < clean:
            print(rng.randint(0, 120), rng.choice(wards), rng.randint(0, 5000))
        else:
            print(age(), rng.choice(wards + [rng.choice(W), "xyz"]), fee())
if kind == "small":
    t = rng.randint(3, 8)
    print(t)
    for _ in range(t):
        case(rng.randint(1, 6), rng.randint(1, 3), rng.choice([0.0, 0.5, 1.0]))
elif kind == "large":
    print(200)
    for _ in range(200):
        case(100, rng.randint(1, 8), 0.7)
elif kind == "clean":
    print(300)
    for _ in range(300):
        case(60, 3, rng.choice([1.0, 0.98]))
else:
    print(1)
    case(20000, 8, 0.0)
