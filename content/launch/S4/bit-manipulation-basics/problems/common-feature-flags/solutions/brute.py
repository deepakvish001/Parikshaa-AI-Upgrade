import sys

# Plainly correct: for every feature b from 0 to 29, count how many users have bit b.
# Everyone has it -> it is in the AND. Someone has it -> it is in the OR. Exactly 1 -> count it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
all_and, any_or, exactly_one = 0, 0, 0
for b in range(30):
    users = 0
    for m in a:
        if (m >> b) & 1:
            users += 1
    if users == n:
        all_and += 2 ** b
    if users >= 1:
        any_or += 2 ** b
    if users == 1:
        exactly_one += 1
print(all_and, any_or, exactly_one)
