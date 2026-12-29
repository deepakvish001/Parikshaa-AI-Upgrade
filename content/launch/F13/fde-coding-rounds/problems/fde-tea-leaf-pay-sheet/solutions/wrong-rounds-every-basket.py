import json


def pay_sheet(workers, rates, lines):
    def tenths(text):
        whole, point, part = text.partition(".")
        digits = whole + part
        if not whole or not digits.isascii() or not digits.isdigit() or (point and len(part) != 1):
            return None
        return int(whole) * 10 + int(part or 0)

    sums, left_out = {}, []
    for number, text in enumerate(lines, 1):
        parts = [p.strip() for p in text.split(",")]
        weight = tenths(parts[2]) if len(parts) == 3 else None
        if weight is None:
            left_out.append({"line": number, "why": "unreadable"})
            continue
        code, field = parts[0].upper(), parts[1].lower()
        if code not in workers:
            left_out.append({"line": number, "why": "no such worker"})
        elif field not in rates:
            left_out.append({"line": number, "why": "no such field"})
        else:
            mine = sums.setdefault(code, [0, 0])
            mine[0] += weight
            mine[1] += (weight * rates[field] + 5) // 10 * 10
    pay = []
    for code, (weight, money) in sorted(sums.items()):
        kg = f"{weight // 10}.{weight % 10}"
        pay.append({"code": code, "name": workers[code], "kg": kg, "paise": (money + 5) // 10})
    return {"pay": pay, "left_out": left_out}


def main():
    for _ in range(int(input())):
        week = json.loads(input())
        print(json.dumps(pay_sheet(week["workers"], week["rates"], week["lines"]), sort_keys=True))


main()
