import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    cars = []
    serial = 0
    for row in lines[1:q + 1]:
        w = row.split()
        op = w[0]
        if op == "new":
            t, name = w[1], w[2]
            if t == "S":
                print("enter SleeperBus")
            if t != "V":
                print("enter Bus")
            print("enter Vehicle")
            serial += 1
            unknown = {"V": "", "B": " seats=?", "S": " seats=? berths=?"}[t]
            print("Vehicle #%d ready: %s%s" % (serial, name, unknown))
            v = {"t": t, "name": name, "serial": serial, "seats": 0, "berths": 0}
            if t != "V":
                print("Bus fields")
                seats = int(w[3])
                if seats < 1:
                    print("failed: no seats")
                    continue
                v["seats"] = seats
                print("Bus ready: %s seats=%d%s" % (name, seats, " berths=?" if t == "S" else ""))
            if t == "S":
                print("SleeperBus fields")
                berths = int(w[4])
                if berths < 1:
                    print("failed: no berths")
                    continue
                v["berths"] = berths
                print("SleeperBus ready: %s seats=%d berths=%d" % (name, v["seats"], berths))
            cars.append(v)
            continue
        v = cars[int(w[1]) - 1]
        t = v["t"]
        if op == "start":
            if t == "S":
                print("lights dimmed")
            print("engine on")
            if t != "V":
                print("doors closed")
            if t == "S":
                print("curtains drawn")
        elif op == "tag":
            text = v["name"]
            if t != "V":
                text += " seats=%d" % v["seats"]
            if t == "S":
                text += " berths=%d" % v["berths"]
            print("#%d %s" % (v["serial"], text))
        elif op == "grow":
            if t == "V":
                print("no seats to grow")
            else:
                v["seats"] += int(w[2])
        else:
            v["name"] = w[2]


main()
