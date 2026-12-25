import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = max(1, A[1])
kind = A[2]
names = ['"Asha"', '" Ravi "', '"Meena K"', '"Jo"']
bad_names = ['""', '" "', "7", "null", "true", '["A"]']
seats = ["1", "40", "12", "7.0", "25"]
bad_seats = ["0", "41", "-3", "2.5", '"7"', "null", "true", "[4]", '""']
fares = ["45", "12.5", "0.25", "100000", "30.00", "1e2"]
bad_fares = ["0", "-5", '"45"', "null", "1e400", "true", "-1e400", "[9]"]
others = ["null", "[]", "[1,2]", "42", '"Asha"', "true", "false", "0"]
broken = ["{", "{name:\"A\"}", "{'name':'A'}", '{"name":"A",}', "NaN", "Infinity", "undefined", '{"seat":01}', "ticket please", "{} {}", "[1,]", '{"fare":NaN}']
print(q)
for i in range(q):
    r = rng.random()
    if kind == "junk" and r < 0.7:
        print(rng.choice(broken + others))
        continue
    if r < 0.08:
        print(rng.choice(broken))
        continue
    if r < 0.16:
        print(rng.choice(others))
        continue
    wrong = {"good": 0.04, "seat": 0.1, "fare": 0.1}.get(kind, 0.2)
    fields = []
    for key, good, bad in (("name", names, bad_names), ("seat", seats, bad_seats), ("fare", fares, bad_fares)):
        p = 0.7 if kind == key else wrong
        roll = rng.random()
        if roll < p * 0.15:
            continue
        fields.append('"%s":%s' % (key, rng.choice(bad) if roll < p else rng.choice(good)))
    if rng.random() < 0.3:
        fields.append('"bus":%d' % rng.randint(1, 99))
    rng.shuffle(fields)
    print("{" + ",".join(fields) + "}")
