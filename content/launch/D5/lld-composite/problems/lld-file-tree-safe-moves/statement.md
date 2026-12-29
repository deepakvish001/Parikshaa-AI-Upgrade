**Write the classes `Node`, `File` and `Folder`** of a file tree. Things can be moved, and a folder never ends up inside itself.

`Node` is the base class of everything in the tree. `Node(name)` starts outside any folder.

- `name()`: its name, which never changes.
- `size()`: its size in KB now. Every kind of node says this for itself.
- `path()`: the names from the outermost folder down to this node, joined by `/`. Outside any folder it is only the name.
- `moveTo(folder)` takes the node out of the folder it is in, puts it last in `folder`, and returns `"ok"`. Whatever is in a moved folder moves with it. It changes **nothing at all** in these cases, looked at in this order:
  1. `folder` is the node itself, or lies somewhere inside it: returns `"loop"`.
  2. The node is already directly in `folder`: returns `"ok"`, and it keeps its place.
  3. `folder` already holds a node of the same name: returns `"taken"`.

`File(name, kb)` is a node of a fixed size. `Folder(name)` is a node whose size is that of everything in it, at any depth; it also has `names()`, a list of the names directly in it, in order. The caller may change that list, and the folder must not notice.

The program derives its own class `LogFile` from your `Node`. It has its own `size()`, which grows at any time.

In Python the method is `move_to`. In C++ the program owns all nodes: keep plain pointers and never delete them.
