# Builds each bill 1 GB at a time, like a meter that ticks: the first GBs of a plan are free,
# every GB after that adds its price. Then it walks the 3 plans in order and keeps the first cheapest.
import sys

g = int(sys.stdin.read().split()[0])
plans = [["LITE", 199, 10, 20], ["PLUS", 299, 25, 15], ["MAX", 499, 10 ** 9, 0]]
best_name, best_cost = None, None
for name, fixed, free, per_gb in plans:
    bill = fixed
    for gb in range(1, g + 1):
        if gb > free:
            bill += per_gb
    if best_cost is None or bill < best_cost:
        best_name, best_cost = name, bill
print(best_name, best_cost)
