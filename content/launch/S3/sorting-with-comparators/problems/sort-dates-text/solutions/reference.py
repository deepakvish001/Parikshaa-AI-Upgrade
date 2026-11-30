import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        date = data[1 + 2 * i].decode()
        code = data[2 + 2 * i].decode()
        # Parse once: year, then month, then day, packed into 1 number YYYYMMDD.
        key = int(date[6:10]) * 10000 + int(date[3:5]) * 100 + int(date[0:2])
        rows.append((key, date, code))   # viz: parse
    # Python's sort is stable: files with the same key keep their input order.
    rows.sort(key=lambda r: r[0])   # viz: sort
    for key, date, code in rows:
        out.append(date + " " + code)   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
