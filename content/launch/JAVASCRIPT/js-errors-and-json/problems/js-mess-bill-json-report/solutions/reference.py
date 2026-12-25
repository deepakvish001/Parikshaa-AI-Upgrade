import json


def money(p):
    return "Rs %d.%02d" % (p // 100, p % 100)


def main():
    hidden = set(input().split()[1:])
    n, total = map(int, input().split())
    students = []
    for _ in range(n):
        t = input().split()
        m = int(t[6])
        p = int(t[7 + m])
        s = {}

        def put(key, value):
            if key not in hidden:
                s[key] = value

        put("name", t[0])
        put("room", int(t[1]))
        put("phone", t[2])
        if int(t[3]):
            put("due", money(int(t[3])))
        if int(t[4]):
            put("fine", money(int(t[4])))
        if t[5] != "-":
            put("note", t[5])
        put("meals", sorted(set(t[7:7 + m])))
        put("paid", [money(int(x)) if int(x) else None for x in t[8 + m:8 + m + p]])
        students.append(s)
    data = {}
    if "students" not in hidden:
        data["students"] = students
    if total and "total" not in hidden:
        data["total"] = money(total)
    print(json.dumps(data, separators=(",", ":"), ensure_ascii=False))


main()
