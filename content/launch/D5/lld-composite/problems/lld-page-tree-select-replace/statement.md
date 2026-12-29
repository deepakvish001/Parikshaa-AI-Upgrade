**Write the classes `Text` and `Element`** of a small web page. The page can be printed, searched, and changed in the middle, also when it holds nodes of a kind that you have never seen.

The interface `PageNode` is given:

- `render()`: the node as one string.
- `select(tag, cls)`: the list of all elements that match, **this node itself included**, in the order in which they open in `render()`. An element matches when `tag` is `*` or its tag, and `cls` is `*` or one of its classes. The list holds the page's own elements, not copies.
- `replace(old, fresh)`: looks **below** this node, at any depth, for the very object `old`; a node that only looks the same does not count. When it is there, a copy of `fresh` takes its place and the answer is `true`. Otherwise nothing changes and the answer is `false`.
- `copy()`: a new node that looks the same and shares nothing with this one that can change, at any depth.

You write:

- `Text(words)`: renders as `words`. It is not an element, and nothing is below it.
- `Element(tag, classes)`: `classes` is a list that belongs to the caller, who may change it later. Renders as `<p class="big hot">`, what is in it, `</p>`. Without classes it is `<p>` and `</p>`, also when nothing is in it.
  - `append(node)` puts a node at the end of the element.
  - `addClass(cls)` adds a class at the end, unless the element has it already.

`fresh` may be anything: a node of the same page, `old` itself, even the page around `old`. Its copy looks like `fresh` before the change.

The program has a `PageNode` of its own, `Frame`. It renders as `{`, one node, `}`, and is itself no element. The program appends every node only once.

In Python: `add_class`. In C++, `select` returns plain pointers.
