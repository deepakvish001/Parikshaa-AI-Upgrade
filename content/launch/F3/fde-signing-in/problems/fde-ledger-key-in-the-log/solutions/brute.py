import json
import re


def letters(text):
    out, i = bytearray(), 0
    raw = text.encode("utf-8")
    while i < len(raw):
        if raw[i] == 37:
            out.append(int(raw[i + 1:i + 3], 16))
            i += 3
        else:
            out.append(raw[i])
            i += 1
    return out.decode("utf-8")


for _ in range(int(input())):
    case = json.loads(input())
    url, headers = case["url"], case["headers"]
    m = re.search(r"([?&])api_key=([^&]*)(&|$)", url, re.IGNORECASE)
    if m:
        before, after = url[:m.start()], url[m.end():]
        url = before + m.group(1) + after if m.group(3) else before
        names = " ".join(headers).lower().split(" ")
        if m.group(2) and "authorization" not in names:
            headers["Authorization"] = "Bearer " + letters(m.group(2))
    print(json.dumps({"url": url, "headers": headers}, sort_keys=True))
