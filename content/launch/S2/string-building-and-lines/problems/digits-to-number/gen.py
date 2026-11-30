# Args: seed t lenlo lenhi [mode]. Prints one test: t digit strings with lenlo..lenhi digits.
# Modes: random (default: about half of the strings start with zeros), nolead (no leading zeros,
#        except the single string "0"), zeros (only zeros), nines (only nines), padded (every
#        string has lenhi digits and starts with at least one zero).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    m = rng.randint(lo, hi)
    if mode == "zeros":
        s = "0" * m
    elif mode == "nines":
        s = "9" * m
    elif mode == "padded":
        z = rng.randint(1, hi)
        s = "0" * z + "".join(rng.choice("0123456789") for _ in range(hi - z))
    else:
        s = "".join(rng.choice("0123456789") for _ in range(m))
        if mode == "nolead":
            s = s.lstrip("0") or "0"
        elif rng.random() < 0.5 and m > 1:
            z = rng.randint(1, m - 1)
            s = "0" * z + s[z:]
        elif m > 1 and s[0] == "0":
            s = rng.choice("123456789") + s[1:]
    lines.append(s)
print("\n".join(lines))
