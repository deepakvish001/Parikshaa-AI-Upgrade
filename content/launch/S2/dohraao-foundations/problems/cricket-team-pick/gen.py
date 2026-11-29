# Args: seed t n [mode]. Prints one test file with t tests of n players "name runs wickets".
# Modes: random (default), vary (each test has a random size from 1 to n), ties (values from tiny ranges, so many ties),
#        nowickets (about half the tests have no wicket at all), falling (every test is weaker than the one before,
#        so bests left over from an earlier test win), allround (runs and wickets trade off so all three awards differ).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
NAMES = ["Rohit", "Virat", "Shubman", "Rishabh", "Hardik", "Jadeja", "Bumrah", "Siraj", "Kuldeep", "Ashwin", "Axar",
         "Shami", "Rahul", "Surya", "Ishan", "Shreyas", "Sanju", "Mithali", "Jhulan", "Smriti", "Harman", "Deepti",
         "Shafali", "Renuka", "Pooja", "Richa", "Jemimah", "Radha", "Sneh", "Asha", "Arjun", "Bela", "Chetan"]


def name():
    if rng.random() < 0.75:
        return rng.choice(NAMES)
    size = rng.randint(1, 10)
    return rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") + "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(size - 1))


lines = [str(t)]
for case in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    lines.append(str(size))
    no_wk = mode == "nowickets" and rng.random() < 0.5
    for _ in range(size):
        if mode == "ties":
            runs, wk = rng.choice([0, 10, 20, 30]), rng.choice([0, 0, 1, 2])
        elif mode == "falling":
            top = max(1, 2000 - case * (2000 // max(1, t)))
            runs, wk = rng.randint(0, top), rng.randint(0, max(0, 10 - case))
        elif mode == "allround":
            wk = rng.randint(0, 10)
            runs = max(0, rng.randint(0, 300) - 20 * wk)
        else:
            runs, wk = rng.randint(0, 2000), rng.randint(0, 10) if rng.random() < 0.6 else 0
        if no_wk:
            wk = 0
        lines.append(f"{name()} {runs} {wk}")
print("\n".join(lines))
