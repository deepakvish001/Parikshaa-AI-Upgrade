import sys

# Mistake: the right greedy, but it prints the 0-based index of the customer who cannot be
# served (the count of customers served before), while customers are numbered from 1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
tens = twenties = 0
for i in range(n):
    note = int(data[1 + i])
    if note == 10:
        tens += 1
        continue
    if note == 20:
        ok = tens >= 1
        if ok:
            tens -= 1
            twenties += 1
    else:
        use20 = min(2, twenties)
        need10 = 4 - 2 * use20
        ok = tens >= need10
        if ok:
            twenties -= use20
            tens -= need10
    if not ok:
        print(i)
        sys.exit(0)
print("YES")
