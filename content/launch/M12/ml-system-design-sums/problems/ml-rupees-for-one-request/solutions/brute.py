import sys


def request_bill(load, hit, tin, tout, vin, vout, busy, least, rent, look):
    most, hours, asked, worked = 0, 0, 0.0, 0.0
    for q in load:
        arriving = q - q * hit
        work = arriving * tin / vin + arriving * tout / vout
        machines = least
        while machines * busy + 0.000001 * busy < work:
            machines += 1
        most = max(most, machines)
        hours += machines
        asked += q * 3600
        worked += work
    bill = hours * rent + asked / 1000 * look
    each = bill / (asked / 1000) if asked > 0 else 0.0
    idle = (hours - worked) / hours if hours > 0 else 0.0
    return most, bill, each, idle


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least = int(data[at]), int(data[at + 3])
        hit, busy, rent, look = float(data[at + 1]), float(data[at + 2]), float(data[at + 4]), float(data[at + 5])
        tin, tout, vin, vout = (int(v) for v in data[at + 6:at + 10])
        at += 10
        load = [float(v) for v in data[at:at + n]]
        at += n
        print("%d %.6f %.6f %.6f" % request_bill(load, hit, tin, tout, vin, vout, busy, least, rent, look))


main()
