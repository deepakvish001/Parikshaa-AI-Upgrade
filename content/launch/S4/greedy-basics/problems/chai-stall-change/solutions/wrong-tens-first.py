import sys

# Wrong greedy: "get rid of the small notes first", so for a 50 it gives 4 tens if it can,
# then 20 + 10 + 10, and only then 20 + 20. The tens run out, and a later customer with a 20
# cannot get the 10 back, although giving 20 + 20 earlier would have kept it.
data = sys.stdin.buffer.read().split()
n = int(data[0])
tens = twenties = 0
ans = "YES"
for i in range(n):
    note = int(data[1 + i])
    ok = True
    if note == 10:
        tens += 1
    elif note == 20:
        if tens >= 1:
            tens -= 1
            twenties += 1
        else:
            ok = False
    else:
        if tens >= 4:
            tens -= 4
        elif twenties >= 1 and tens >= 2:
            twenties -= 1
            tens -= 2
        elif twenties >= 2:
            twenties -= 2
        else:
            ok = False
    if not ok:
        ans = str(i + 1)
        break
print(ans)
