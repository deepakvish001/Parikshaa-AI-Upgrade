def main():
    q = int(input())
    limit = int(input())
    pairs = []
    posts = []
    for _ in range(q - 1):
        w = input().split()
        if w[0] == "follow":
            if (w[1], w[2]) not in pairs:
                pairs.append((w[1], w[2]))
        elif w[0] == "unfollow":
            pairs = [x for x in pairs if x != (w[1], w[2])]
        elif w[0] == "post":
            crowd = [p for p, m in pairs if m == w[1]]
            posts.append({"id": int(w[2]), "maker": w[1], "crowd": crowd, "alive": True})
            print("post", w[2], len(crowd) if len(crowd) < limit else 0)
        elif w[0] == "delete":
            hit = [x for x in posts if x["id"] == int(w[1]) and x["alive"]]
            for x in hit:
                x["alive"] = False
            print("delete", w[1], "yes" if hit else "no")
        else:
            person, before, size = w[1], int(w[2]), int(w[3])
            seen = []
            for x in reversed(posts):
                reached = len(x["crowd"]) >= limit or person in x["crowd"]
                if x["alive"] and reached and (person, x["maker"]) in pairs:
                    if before == 0 or x["id"] < before:
                        seen.append(x["id"])
            print(person + ":", " ".join(map(str, seen[:size])) or "-")


main()
