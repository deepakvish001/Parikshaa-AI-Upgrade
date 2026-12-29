def main():
    q = int(input())
    batch = int(input())
    owner, names = {}, []
    for _ in range(2):
        name, *devs = input().split()
        names.append(name)
        for d in devs:
            owner[d] = name
    log = []
    for _ in range(q - 3):
        w = input().split()
        if w[0] == "send":
            old = [i for i, m in enumerate(log) if m["from"] == w[1] and m["key"] == w[2]]
            if not old:
                log.append({"from": w[1], "key": w[2], "text": w[3], "saved": set(), "read": set()})
                old = [len(log) - 1]
            print(w[1], old[0] + 1)
        elif w[0] == "sync":
            for m in log[:int(w[2])]:
                m["saved"].add(owner[w[1]])
            rest = [f"{i + 1}={m['text']}" for i, m in enumerate(log) if i + 1 > int(w[2])]
            print(w[1] + ":", " ".join(rest[:batch]) or "-")
        elif w[0] == "read":
            for m in log[:int(w[2])]:
                m["saved"].add(owner[w[1]])
                m["read"].add(owner[w[1]])
        elif w[0] == "mark":
            m = log[int(w[1]) - 1]
            other = [n for n in names if n != owner[m["from"]]][0]
            state = "read" if other in m["read"] else "delivered" if other in m["saved"] else "sent"
            print(w[1], state)
        else:
            print(w[1], sum(1 for m in log if owner[m["from"]] != w[1] and w[1] not in m["read"]))


main()
