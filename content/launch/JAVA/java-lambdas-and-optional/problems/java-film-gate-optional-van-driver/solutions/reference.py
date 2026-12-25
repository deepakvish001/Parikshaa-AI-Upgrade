import sys


def main():
    d = sys.stdin.read().split("\n")
    q = int(d[0])
    people = {}
    vans = {}
    slips = 0
    out = []
    for i in range(1, q + 1):
        w = d[i].split()
        if w[0] == "p":
            people[w[1]] = (w[2], w[3])
        elif w[0] == "v":
            vans[w[1]] = w[2]
        else:
            status, van = people.get(w[1], ("out", "-"))
            driver = vans.get(van, "-") if status == "in" and van != "-" else "-"
            if driver == "-":
                slips += 1
                out.append(f"TEMP-{slips}")
            else:
                out.append(driver)
    out.append(str(slips))
    print("\n".join(out))


main()
