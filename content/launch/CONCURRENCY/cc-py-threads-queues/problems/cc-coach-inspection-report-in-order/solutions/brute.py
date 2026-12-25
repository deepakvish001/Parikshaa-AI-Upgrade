import sys

data = list(map(int, sys.stdin.read().split()))
for i in range(data[0]):
    number, wear = data[2 + 3 * i], data[3 + 3 * i]
    if wear > 900:
        print("jammed", number)
    elif wear > 500:
        print(number, "repair")
    else:
        print(number, "ok")
