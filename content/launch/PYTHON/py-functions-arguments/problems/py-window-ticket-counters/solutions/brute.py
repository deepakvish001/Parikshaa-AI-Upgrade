import sys

rows = sys.stdin.read().split("\n")
q, price = map(int, rows[0].split())
box = 0
sold = []
for row in rows[1:q + 1]:
    w = row.split()
    if w[0] == "open":
        sold.append(0)
        print("window", len(sold))
    elif w[0] == "fare":
        price = int(w[1])
        print("fare", price)
    elif w[0] == "close":
        print(box, 0)
        box = 0
    else:
        k, c = int(w[1]) - 1, int(w[2])
        if sold[k] + c >= 0:
            sold[k] += c
            box += c * price
            print(sold[k], box)
        else:
            print("refused", box)
