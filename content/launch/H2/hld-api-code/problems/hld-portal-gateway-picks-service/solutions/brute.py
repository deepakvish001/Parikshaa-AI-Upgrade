q = int(input())
routes = []
for _ in range(q):
    word, *rest = input().split()
    if word == "route":
        prefix, methods, service = rest
        # Always written with one slash at the end, so whole parts are compared.
        routes.append((prefix if prefix.endswith("/") else prefix + "/", methods.split(","), service))
        continue
    method, path = rest
    if "?" in path:
        path = path[:path.index("?")]
    if not path.endswith("/"):
        path += "/"
    covering = [r for r in routes if path[:len(r[0])] == r[0]]
    if not covering:
        print("404")
        continue
    longest = max(len(r[0]) for r in covering)
    best = [r for r in covering if len(r[0]) == longest]
    names = [r[2] for r in best if method in r[1]]
    print("to " + names[0] if names else "405 " + " ".join(sorted(sum((r[1] for r in best), []))))
