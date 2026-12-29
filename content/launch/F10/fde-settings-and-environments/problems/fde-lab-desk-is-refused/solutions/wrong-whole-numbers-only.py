import json


def check_caller(peer, header, proxies, allow):
    def address(text):
        text = text.strip()
        if text.startswith("::ffff:"):
            text = text[7:]
        parts = text.split(".")
        if len(parts) != 4:
            return None
        for p in parts:
            if p == "" or len(p) > 3 or any(c not in "0123456789" for c in p):
                return None
            if int(p) > 255 or str(int(p)) != p:
                return None
        return text

    def number(text):
        value = 0
        for p in text.split("."):
            value = value * 256 + int(p)
        return value

    client = address(peer)
    if client in proxies:
        client = None
        for part in reversed((header or "").split(",")):
            seen = address(part)
            if seen in proxies:
                continue
            client = seen
            break
    if client is None:
        return {"client": None, "ok": False}
    for entry in allow:
        base, _, n = entry.partition("/")
        rest = 32 - int(n or 32)
        k = (32 - rest) // 8
        if client.split(".")[:k] == base.split(".")[:k]:
            return {"client": client, "ok": True}
    return {"client": client, "ok": False}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_caller(case["peer"], case["header"], case["proxies"], case["allow"]), sort_keys=True))


main()
