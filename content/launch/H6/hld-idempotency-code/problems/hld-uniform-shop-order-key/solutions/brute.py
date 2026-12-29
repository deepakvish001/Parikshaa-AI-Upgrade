q = int(input())
keep = int(input())
stock, up, made, past = [], True, 0, []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "stock":
        stock += [w[1]] * int(w[2])
    elif w[0] in ("down", "up"):
        up = w[0] == "up"
    else:
        now, who = int(w[1]), w[2] + " " + w[3]
        wish = sorted(w[4].strip("{}").split(","))
        found = [p for p in past if p[0] == who and p[1] > now - keep]
        if found:
            print(found[-1][3] if found[-1][2] == wish else "key used")
        elif not up:
            print("try again")
        else:
            item = [x for x in wish if "item" in x][0].split(":")[1].strip('"')
            count = int([x for x in wish if "count" in x][0].split(":")[1])
            if stock.count(item) >= count:
                for _ in range(count):
                    stock.remove(item)
                made += 1
                says = "order " + str(made)
            else:
                says = "sold out"
            past.append((who, now, wish, says))
            print(says)
print("orders", made)
