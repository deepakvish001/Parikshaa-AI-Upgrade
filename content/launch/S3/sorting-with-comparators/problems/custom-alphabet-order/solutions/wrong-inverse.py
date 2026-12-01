import sys

# Bug: maps the letter at place i of the normal alphabet to alphabet[i], the wrong direction.
# It uses "which letter sits at place c" instead of "at which place sits c". The 2 only agree when
# the new alphabet is its own inverse, like a..z or z..a.
data = sys.stdin.read().split()
alphabet = data[0]
n = int(data[1])
table = str.maketrans("abcdefghijklmnopqrstuvwxyz", alphabet)
words = data[2:2 + n]
words.sort(key=lambda w: w.translate(table))
sys.stdout.write("\n".join(words) + "\n")
