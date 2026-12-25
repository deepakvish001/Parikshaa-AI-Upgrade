import sys

data = sys.stdin.read().split()
for i in range(int(data[0])):
    roll, house, name, fund, locker, km = data[1 + 6 * i:7 + 6 * i]
    code, far = int(locker), float(km)
    print(int(roll), house, name, int(fund), code)
    print(format(code, "x"), format(code, "o"), format(far, ".6f"), format(far, ".6e"))
