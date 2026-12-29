**Write the classes `Container` and `Request`**, so that each part lives as long as its lifetime says.

A `Part` has `describe()` and `close()`. A **maker** is a function that takes a `Request` and returns a new part; it asks that request for the parts it needs. The program brings both.

`Container()` starts empty and has two methods:

- `put(name, lifetime, maker)` keeps the maker. It makes nothing.
- `openRequest()` returns a new, open `Request`. Many can be open at once.

`Request` has two methods. `get(name)` returns a part, by its lifetime:

- `single`: one part for the whole container. It is made when it is first asked for, in any request, and from then on every request gets the same one.
- `request`: one part for each request, made when that request first asks.
- `fresh`: a new part for each ask.

`close()` ends the request. It calls `close()` once on every `request` part made in it, **the one made last first**. A part counts as made when its maker returns, so its needs were made before it. `single` and `fresh` parts are never closed.

After `close()`, a `get` on this request returns null (`None` in Python, `nullptr` in C++) and makes nothing, and a second `close()` does nothing. The container and its other requests go on.

In Python the method is `open_request`.
