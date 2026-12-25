import html
import sys


def esc(text):
    return html.escape(text, quote=True).replace("&#x27;", "&#39;")


data = sys.stdin.read().split("\n")
for row in data[1:1 + int(data[0])]:
    kind, *v = row.split("|")
    if kind == "1":
        print("<h1>" + esc(v[0]) + "</h1>")
    elif kind == "2":
        print('<p title="' + esc(v[0]) + '">' + esc(v[1]) + " - Rs " + str(int(v[2])) + "</p>")
    elif kind == "3":
        print("<ul><li>" + ", ".join(esc(x) for x in v) + "</li></ul>")
    elif kind == "4":
        print(esc(v[0]) + esc(v[1]))
    else:
        print("<b>open & free</b>")
