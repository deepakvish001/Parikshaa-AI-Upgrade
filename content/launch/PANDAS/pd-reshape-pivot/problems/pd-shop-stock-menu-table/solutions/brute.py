import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    n = int(next(d))
    m = int(next(d))
    menu = [next(d) for _ in range(m)]
    total = {}
    for _ in range(n):
        counter = next(d)
        sweet = next(d)
        boxes = int(next(d))
        row = total.setdefault(counter, {})
        row[sweet] = row.get(sweet, 0) + boxes
    print(len(total))
    for counter in sorted(total):
        print(counter, *[total[counter].get(s, 0) for s in menu])
