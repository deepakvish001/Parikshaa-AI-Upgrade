import sys
d = iter(sys.stdin.read().split())
def whole(s):
    return all(c in "0123456789" for c in s)
for _ in range(int(next(d))):
    wards = [next(d) for _ in range(int(next(d)))]
    report = []
    for row in range(int(next(d))):
        age, ward, fee = next(d), next(d), next(d)
        broken = []
        if not (whole(age) and int(age) <= 120):
            broken.append("age")
        if ward not in wards:
            broken.append("ward")
        if not whole(fee):
            broken.append("fee")
        if broken:
            report.append(str(row + 1) + ":" + "+".join(broken))
    print(" ".join(report) if report else "OK")
