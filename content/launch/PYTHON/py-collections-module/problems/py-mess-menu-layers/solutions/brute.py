import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    base = {}
    for i in range(1, n + 1):
        name, price = lines[i].split()
        base[name] = int(price)
    layers = [base]
    for line in lines[n + 1:n + q + 1]:
        part = line.split()
        c = part[0]
        if c == "NEW":
            layers.append({})
        elif c == "END":
            if len(layers) == 1:
                print("no")
            else:
                layers.pop()
        elif c == "PUT":
            layers[-1][part[1]] = int(part[2])
        elif c == "OFF":
            if part[1] in layers[-1]:
                del layers[-1][part[1]]
            else:
                print("no")
        elif c == "BASE":
            base[part[1]] = int(part[2])
        elif c == "GET":
            found = "-"
            for layer in layers:
                if part[1] in layer:
                    found = layer[part[1]]
            print(found)
        else:
            names = []
            for layer in layers:
                for name in layer:
                    if name not in names:
                        names.append(name)
            print(len(names))


main()
