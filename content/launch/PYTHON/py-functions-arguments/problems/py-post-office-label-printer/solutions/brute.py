import sys

rows = sys.stdin.read().split("\n")
for row in rows[1:int(rows[0]) + 1]:
    w = row.split()
    if w[0] == "bad":
        print("refused")
        continue
    city, cod, others = "Pune", "0", []
    for pair in w[3:]:
        key, value = pair.split("=")
        if key == "city":
            city = value
        elif key == "cod":
            cod = value
        else:
            others.append(pair)
    print(" ".join([w[1], city, cod] + others))
