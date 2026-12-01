# A different way: no ladder at all. Make a separate True/False fact for each group of people,
# so exactly 1 group fact is True, and add up price * fact (True counts as 1, False as 0).
import sys

data = sys.stdin.read().split()
age, d, h = int(data[0]), int(data[1]), int(data[2])
child = age < 12
senior = age >= 60 and not child
adult = not child and not senior
weekend = d in (6, 7)
price = 100 * child + 120 * senior + 200 * (adult and weekend) + 150 * (adult and not weekend)
price -= 30 * (h >= 22)
print(price)
