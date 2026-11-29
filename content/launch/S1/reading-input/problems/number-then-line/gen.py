# Args: seed shelflo shelfhi minlen maxlen. Prints a shelf number and, on the next line,
# a title of minlen..maxlen characters: letters and digits, words separated by single spaces.
import random
import sys

args = sys.stdin.readline().split()
seed, slo, shi, minlen, maxlen = (int(x) for x in args[:5])
rng = random.Random(seed)
shelf = rng.randint(slo, shi)
n = rng.randint(minlen, maxlen)
letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
digits = "0123456789"
out = rng.choice(letters)
while len(out) < n:
    r = rng.random()
    if r < 0.7 or out[-1] == " ":
        ch = rng.choice(letters)
    elif r < 0.8:
        ch = rng.choice(digits)
    else:
        ch = " "
    out += ch
if out[-1] == " ":
    out = out[:-1] + rng.choice(letters)
print(shelf)
print(out)
