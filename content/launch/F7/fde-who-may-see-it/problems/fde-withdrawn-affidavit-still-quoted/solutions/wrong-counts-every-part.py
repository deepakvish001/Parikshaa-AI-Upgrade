import json


def remove_file(index, file_id):
    parts, words = index["parts"], index["words"]
    held = [p for p, part in parts.items() if file_id in part["files"]]
    gone = 0
    for p in held:
        part = parts[p]
        part["files"].remove(file_id)
        if part["files"]:
            continue
        for w in part["words"]:
            words[w].remove(p)
            if not words[w]:
                del words[w]
        del parts[p]
        gone += 1
    return len(held)


def add_file(index, file, number):
    """Our side: puts a file into the index. A part that is there already only gets one more file."""
    for text in file["parts"]:
        words = sorted(set(text.split()))
        for part in index["parts"].values():
            if part["words"] == words:
                if file["id"] not in part["files"]:
                    part["files"].append(file["id"])
                break
        else:
            number[0] += 1
            p = "P%d" % number[0]
            index["parts"][p] = {"files": [file["id"]], "words": words}
            for w in words:
                index["words"].setdefault(w, []).append(p)


def find(index, word):
    found = set()
    for p in index["words"].get(word, []):
        if p not in index["parts"]:
            return "broken: %s leads to a part that is gone" % word
        found.update(index["parts"][p]["files"])
    return sorted(found)


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        index, number, out = {"parts": {}, "words": {}}, [0], []
        for f in c["files"]:
            add_file(index, f, number)
        for s in c["steps"]:
            if "find" in s:
                out.append(find(index, s["find"]))
            elif "add" in s:
                add_file(index, s["add"], number)
            else:
                out.append(remove_file(index, s["delete"]))
        links = sum(len(ids) for ids in index["words"].values())
        print(json.dumps({"steps": out, "words": sorted(index["words"]), "parts": len(index["parts"]), "links": links}, sort_keys=True))


main()
