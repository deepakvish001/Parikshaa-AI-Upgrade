import json


def find_slip(invoice):
    lines = invoice["lines"]

    def adds_up():
        return (
            all(x["qty"] * x["price"] == x["amount"] for x in lines)
            and sum(x["amount"] for x in lines) == invoice["subtotal"]
            and invoice["subtotal"] + invoice["freight"] - invoice["discount"] == invoice["total"]
        )

    def one_digit_off(a, b):
        a, b = str(a), str(b)
        return len(a) == len(b) and sum(x != y for x, y in zip(a, b)) == 1

    if adds_up():
        return {"ok": True, "fixes": []}
    tries = []
    for no, x in enumerate(lines, 1):
        tries.append((x, "qty", no, x["amount"] // x["price"]))
        tries.append((x, "price", no, x["amount"] // x["qty"]))
        tries.append((x, "amount", no, x["qty"] * x["price"]))
    subtotal, freight, discount, total = (invoice[k] for k in ("subtotal", "freight", "discount", "total"))
    tries.append((invoice, "subtotal", 0, sum(x["amount"] for x in lines)))
    tries.append((invoice, "freight", 0, total + discount - subtotal))
    tries.append((invoice, "discount", 0, subtotal + freight - total))
    tries.append((invoice, "total", 0, subtotal + freight - discount))
    fixes = []
    for place, field, no, value in tries:
        read = place[field]
        if one_digit_off(read, value):
            place[field] = value
            if adds_up():
                fixes.append({"field": field, "line": no, "value": value})
            place[field] = read
            if fixes:
                break
    return {"ok": False, "fixes": fixes}


def main():
    for _ in range(int(input())):
        answer = find_slip(json.loads(input()))
        answer["fixes"].sort(key=lambda f: (f["line"], f["field"]))
        print(json.dumps(answer, sort_keys=True))


main()
