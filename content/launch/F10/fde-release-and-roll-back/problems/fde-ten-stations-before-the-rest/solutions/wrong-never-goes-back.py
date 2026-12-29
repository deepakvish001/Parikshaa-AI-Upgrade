import hashlib
import json


def bucket(version, name):
    """A fixed number from 0 to 99 for this release and this station."""
    digest = hashlib.sha256((version + "/" + name).encode("utf-8")).hexdigest()
    return int(digest, 16) % 100


def version_for(station, releases):
    def may_run(r):
        if r["state"] == "withdrawn" or station["model"] < r["needs_model"]:
            return False
        if r["version"] == station["runs"]:
            return True
        if r["state"] == "paused":
            return False
        if r["percent"] in (0, 100):
            return r["percent"] == 100
        if station["lane"] != "normal":
            return station["lane"] == "early"
        return bucket(r["version"], station["name"]) < r["percent"]

    def three(v):
        return tuple(int(p) for p in v.split("."))

    good = [r["version"] for r in releases if may_run(r) and three(r["version"]) >= three(station["runs"])] or [station["runs"]]
    return max(good, key=lambda v: tuple(int(p) for p in v.split(".")), default=None)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([version_for(s, case["releases"]) for s in case["stations"]]))


main()
