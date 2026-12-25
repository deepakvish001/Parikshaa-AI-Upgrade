import sys

rows = sys.stdin.read().split("\n")
table = [1, 1]
for i in range(2, 301):
    table.append((table[-1] + table[-2]) % 10)
done = set()
fares = set()
bays = set()
bay_runs = 0
for row in rows[1:int(rows[0]) + 1]:
    part = row.split()
    nums = [int(x) for x in part[1:]]
    if part[0] == "W":
        n = nums[0]
        done.update(range(n + 1) if n >= 2 else [n])
        answer = table[n]
    elif part[0] == "F":
        a, b = nums
        fares.add((a, b))
        answer = 0 if a == b else 7 * abs(a - b) + a
    else:
        n = nums[0]
        if n % 7 == 3:
            bay_runs += 1
            answer = "closed"
        else:
            if n not in bays:
                bays.add(n)
                bay_runs += 1
            answer = n % 5
    print(answer, len(done), len(fares), bay_runs)
