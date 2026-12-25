import sys

lines = sys.stdin.read().split("\n")
n = int(lines[0])
grand = 0
for row in lines[1:n + 1]:
    first = row.index(",")
    second = row.index(",", first + 1)
    count = 0
    total = 0
    word = ""
    for ch in row[second + 1:] + " ":
        if ch != " ":
            word += ch
        elif word:
            count += 1
            total += int(word)
            word = ""
    grand += total
    print("|".join([row[:first], row[first + 1:second], str(count), str(total)]))
print("all", grand)
