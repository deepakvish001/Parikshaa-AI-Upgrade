**Write the class `Wizard`**, a form of many pages that can go back to a checkpoint and take another way from there.

The interface `Route` is given. `next(page, form)` returns the page that follows `page`; `form` is a map from field to value. The program brings its own route, and its answers can change with time.

- `Wizard(route, first)` opens the page `first` with an empty form.
- `page()` returns the page that is open.
- `fill(field, value)` writes the value. A field that has a value gets the new one. Any field can be filled on any page.
- `form()` returns a list of texts `field=value`, in alphabetical order of the fields.
- `forward()` asks the route once and opens the page it returns.
- `mark(name)` makes a checkpoint of the open page and the whole form. If the name is in use, the old checkpoint of that name is removed, and the new one is the latest.
- `goBack(name)` opens the page of that checkpoint, with the form as it was then. **All checkpoints made after it are removed**; the checkpoint itself stays, so you can come back to it again. It returns `false` and changes nothing if there is no such checkpoint, otherwise `true`.
- `marks()` returns the names of the checkpoints, oldest first.

The page `end` is the last one. There `fill` and `forward` return `false`, change nothing and do not ask the route; everywhere else they return `true`. `mark` and `goBack` work on `end` too.

`goBack` **never asks the route**: the way may be different by now.

The program counts how often the route is asked. In Python the method is `go_back`.
