import sys
rows = sys.stdin.read().split("\n")
for row in rows[1:int(rows[0]) + 1]:
    names = row.split()[1:]
    if "Scan" in names and "Lab" in names:
        if names.index("Lab") < names.index("Scan"):
            print("impossible")
            continue
    order = []
    for i, name in enumerate(names):
        order.append(name)
        if name == "Scan" and "Lab" not in names:
            order.append("Lab")
    log = [n + "+" for n in order] + ["Desk"]
    money = 100
    for name in reversed(order):
        log.append(name + "-")
        if name == "Lab":
            money += 300
        elif name == "Scan":
            money += 500
        elif name == "Pharmacy":
            money += 150
        elif name == "Insurance":
            money -= money // 5
        else:
            money += money // 10
    print(" ".join(log))
    print(money)
