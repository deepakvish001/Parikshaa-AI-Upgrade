import sys

rows = sys.stdin.read().split("\n")
balance = 0
book = []
for i in range(1, int(rows[0]) + 1):
    nums = [int(w) for w in rows[i].split()]
    if nums[0] == 1:
        todo = [nums[1]]
    else:
        todo = nums[3:] + [nums[1]]
    for amount in todo:
        balance += amount
        book.append(balance)
for value in book:
    print(value)
print(balance)
