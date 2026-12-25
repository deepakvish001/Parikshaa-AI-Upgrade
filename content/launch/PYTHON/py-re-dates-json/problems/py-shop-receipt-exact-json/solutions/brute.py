import json
import sys


def units(value):
    text = str(value)
    whole, _, part = text.partition(".")
    return int(whole + (part + "000")[:3])


def half_up(number, step):
    return (2 * number + step) // (2 * step)


def money(paise):
    return '"%d.%02d"' % (paise // 100, paise % 100)


rows = sys.stdin.read().split("\n")
for i in range(1, int(rows[0]) + 1):
    order = json.loads(rows[i], parse_float=str)
    lines = {}
    count = 0
    for item in order["items"]:
        paise = half_up(units(item["price"]) * item["qty"], 10)
        lines[item["name"]] = lines.get(item["name"], 0) + paise
        count += item["qty"]
    sub = sum(lines.values())
    tax = half_up(sub * order["tax"], 100)
    body = ",".join('"%s":%s' % (name, money(lines[name])) for name in sorted(lines))
    print('{"count":%d,"lines":{%s},"sub":%s,"tax":%s,"total":%s}' % (count, body, money(sub), money(tax), money(sub + tax)))
