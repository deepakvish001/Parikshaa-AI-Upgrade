import sys

data = sys.stdin.read().split()
age, d, h = int(data[0]), int(data[1]), int(data[2])
if d == 6 or d == 7:       # the weekend rung is asked first, so children and seniors also pay 200 on weekends
    price = 200
elif age < 12:
    price = 100
elif age >= 60:
    price = 120
else:
    price = 150
if h >= 22:
    price = price - 30
print(price)
