import json


def board(messages):
    shown, version = {}, {}
    for m in messages:
        truck, this = m["truck"], (m["boot"], m["n"])
        if truck not in shown:
            shown[truck] = {"door": m["door"], "temp": m["temp"], "late": 0}
            version[truck] = this
        elif this > version[truck]:
            shown[truck]["door"] = m["door"]
            if m["temp"] is not None:
                shown[truck]["temp"] = m["temp"]
            version[truck] = this
        else:
            shown[truck]["late"] += 1
    return shown


def main():
    for _ in range(int(input())):
        print(json.dumps(board(json.loads(input())["messages"]), sort_keys=True))


main()
