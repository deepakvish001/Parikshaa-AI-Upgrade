# A different, more literal way: treat the number as text and add its characters as digits,
# again and again, until the text has 1 character.
import sys

t = sys.stdin.read().split()[0]
rounds = 0
while len(t) > 1:
    t = str(sum(int(ch) for ch in t))
    rounds += 1
print(rounds, t)
