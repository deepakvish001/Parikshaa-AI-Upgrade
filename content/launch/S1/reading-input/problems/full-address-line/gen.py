# Args: seed minlen maxlen double. Prints one address line of minlen..maxlen characters:
# letters, digits, spaces and commas, no space at the start or end.
# double = 1 allows 2 spaces in a row; double = 0 keeps single spaces.
import random
import sys

args = sys.stdin.readline().split()
seed, minlen, maxlen, double = (int(x) for x in args[:4])
rng = random.Random(seed)
n = rng.randint(minlen, maxlen)
letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
digits = "0123456789"
out = rng.choice(letters)
while len(out) < n:
    r = rng.random()
    if out[-1] == "," :
        ch = " "
    elif r < 0.62:
        ch = rng.choice(letters)
    elif r < 0.75:
        ch = rng.choice(digits)
    elif r < 0.82 and out[-1] != " ":
        ch = ","
    else:
        ch = " "
    if ch == " " and out[-1] == " " and not double:
        ch = rng.choice(letters)
    if ch == " " and out[-1] == " " and len(out) >= 2 and out[-2] == " ":
        ch = rng.choice(letters)
    out += ch
if out[-1] in " ,":
    out = out[:-1] + rng.choice(letters)
print(out)
