import sys

costs = []
people_list = []
nights = 0
for raw in sys.stdin.read().split("\n"):
    if raw.strip() == "END":
        break
    words = raw.split()
    if len(words) == 0:
        continue
    amount = int(words[0])
    if words[2] == "1":
        amount = amount + 20
        nights += 1
    costs.append(amount)
    people_list.append(int(words[1]))
for i in range(len(costs)):
    c = costs[i]
    p = people_list[i]
    share = 0
    rest = c
    q = abs(c) // p
    share = q if c >= 0 else -q
    rest = c - share * p
    if rest < 0:
        share -= 1
        rest += p
    tens = c // 10
    over = c - tens * 10
    if over > 5 or (over == 5 and tens % 2 == 1):
        tens += 1
    top = costs[0]
    for j in range(i + 1):
        if costs[j] > top:
            top = costs[j]
    print(share, rest, tens * 10, top)
print(nights)
