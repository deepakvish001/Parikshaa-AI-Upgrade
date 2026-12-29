import json
from urllib.parse import urljoin


def home(address):
    return "/".join(address.split("?")[0].split("/")[:3])


def walk(case):
    chain, end = [case["url"]], None
    while end is None:
        page = case["pages"].get(chain[-1], {"status": 404})
        if page["status"] not in (301, 302, 303, 307, 308):
            end = "done"
        elif not page.get("location"):
            end = "lost"
        else:
            following = urljoin(chain[-1], page["location"])
            if following in chain:
                end = "loop"
            else:
                chain.append(following)
    if len(chain) - 1 > case["limit"]:
        chain, end = chain[:case["limit"] + 1], "too many"
    status = case["pages"].get(chain[-1], {"status": 404})["status"]
    calls = [[a, home(a) == home(case["url"])] for a in chain]
    return {"result": end, "status": status, "url": chain[-1], "calls": calls}


for _ in range(int(input())):
    print(json.dumps(walk(json.loads(input())), sort_keys=True))
