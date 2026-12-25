import sys

d = sys.stdin.read().split("\n")
n, m, q = map(int, d[0].split())
keep = {"book": 12, "film": 5, "magazine": 8}
items = []
for row in d[1:n + 1]:
    k, price = row.split()
    items.append({"k": k, "p": int(price), "s": "IN", "who": 0, "due": 0})
owes = [0] * (m + 1)
print("abstract ok")


def held(who):
    return [j + 1 for j in range(n) if items[j]["s"] == "OUT" and items[j]["who"] == who]


for row in d[n + 1:n + 1 + q]:
    p = row.split()
    c = p[0]
    if c == "lend":
        day, x, who = int(p[1]), items[int(p[2]) - 1], int(p[3])
        if x["s"] != "IN":
            print("not on shelf")
        elif len(held(who)) >= 3:
            print("limit")
        elif owes[who] >= 50:
            print("fine due")
        else:
            x["s"], x["who"], x["due"] = "OUT", who, day + keep[x["k"]]
            print("due", x["due"])
    elif c == "back":
        day, x = int(p[1]), items[int(p[2]) - 1]
        if x["s"] != "OUT":
            print("not lent")
            continue
        late = day - x["due"]
        fee = 0
        if late > 0:
            if x["k"] == "book":
                fee = late + late
            elif x["k"] == "film":
                for _ in range(late):
                    if fee < 60:
                        fee += 10
            else:
                fee = 15
        owes[x["who"]] += fee
        x["s"] = "IN"
        print("fee", fee)
    elif c == "pay":
        who, a = int(p[1]), int(p[2])
        owes[who] = owes[who] - a if a < owes[who] else 0
        print("owes", owes[who])
    elif c == "lose":
        x = items[int(p[1]) - 1]
        if x["s"] != "OUT":
            print("not lent")
        else:
            x["s"] = "LOST"
            owes[x["who"]] += x["p"]
            print("owes", owes[x["who"]])
    elif c == "find":
        x = items[int(p[1]) - 1]
        if x["s"] == "LOST":
            x["s"] = "IN"
            print("found")
        else:
            print("not lost")
    elif c == "item":
        x = items[int(p[1]) - 1]
        if x["s"] == "OUT":
            print("OUT", x["who"], x["due"])
        else:
            print(x["s"])
    else:
        who = int(p[1])
        got = held(who)
        print("holds", " ".join(map(str, got)) if got else "-", "owes", owes[who])
