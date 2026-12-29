**Write the class `Pad`**, a drawing pad that can hand out a snapshot of its picture and later go back to it.

The interface `Snapshot` is given. It has one method, `title()`. Nobody outside the pad can learn more than that from a snapshot. You write the class behind it.

- `Pad()` starts with an empty picture.
- `draw(shape, color)` puts a new shape on top of the picture.
- `recolor(place, color)` gives the shape at `place` a new colour. The first shape drawn has place `1`. It returns `false` and changes nothing if there is no such place, otherwise `true`.
- `picture()` returns a list of texts `shape:color`, in the order of drawing.
- `save(title)` returns a `Snapshot` of the picture as it is now. Its `title()` is the given title.
- `restore(snapshot)` makes the picture what it was at that `save`, and returns `true`.

`restore` takes **only a snapshot that this same pad made**. For one from another pad, or for some other class that implements `Snapshot`, it returns `false` and the picture stays.

A snapshot never changes: whatever is drawn or recoloured later, before or after a `restore`, it can be restored again and again with the same result.

The program keeps the snapshots; the pad does not need a list of them. The program also has two pads and a `Snapshot` class of its own.
