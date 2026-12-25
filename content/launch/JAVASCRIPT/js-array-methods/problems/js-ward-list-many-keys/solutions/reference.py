import sys


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    rows = []
    for i in range(1, n + 1):
        name, ward, urgency, age = data[i].split()
        rows.append({"name": name, "ward": ward, "urgency": int(urgency), "age": int(age)})
    q = int(data[n + 1])
    for i in range(q):
        parts = data[n + 2 + i].split()
        pairs = [(parts[1 + 2 * j], parts[2 + 2 * j]) for j in range(int(parts[0]))]
        order = list(rows)
        for field, direction in reversed(pairs):
            order.sort(key=lambda r: r[field], reverse=direction == "desc")
        print(" ".join(r["name"] for r in order))
    print(" ".join(r["name"] for r in rows))


main()
