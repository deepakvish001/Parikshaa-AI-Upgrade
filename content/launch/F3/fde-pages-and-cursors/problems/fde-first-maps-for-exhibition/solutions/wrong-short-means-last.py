import sys
import json


class Archive:
    """The archive's side: a busy archive sends fewer maps than you asked for."""

    def __init__(self, titles, gives):
        self.titles, self.gives, self.asked = titles, gives, []

    def maps(self, skip, take):
        most = self.gives[min(len(self.asked), len(self.gives) - 1)]
        self.asked.append([skip, take])
        if len(self.asked) > 2000:
            sys.exit("more than 2000 calls: does your loop end?")
        end = skip + min(take, most)
        return {"maps": self.titles[skip:end], "more": end < len(self.titles)}


def first_maps(client, need):
    maps, more = [], True
    while more and len(maps) < need:
        answer = client.maps(len(maps), need - len(maps))
        maps.extend(answer["maps"])
        more = answer["more"] and len(answer["maps"]) == need - len(maps) + len(answer["maps"])
    return maps


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Archive(case["archive"], case["gives"])
        maps = first_maps(client, case["need"])
        print(json.dumps({"asked": client.asked, "maps": maps}, sort_keys=True))


main()
