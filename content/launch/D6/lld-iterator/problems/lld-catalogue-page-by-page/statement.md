**Write the classes `Catalogue` and `CatalogueWalk`**, so that a program can read a far catalogue item by item, while only the pages that are needed are asked for.

The catalogue holds different names in alphabetical order. The interface `Source` is given: `fetch(number)` returns a `Page`. The first page has number 1. A `Page` has `items` (its names, in order), `last` (true when no items come after this page) and `version`, a number that grows whenever an item comes or goes.

`Catalogue(source)` has one method, `walk(limit)`: a new `CatalogueWalk` that gives at most `limit` items. Several walks may be open; they share nothing but the source. A `CatalogueWalk` has:

- `peek()`: the word that `next()` would return now, without moving on.
- `next()`: returns the next item and moves on. It returns `end` when `limit` items were given or the catalogue has no more, and `changed` as told below.
- `resume()`: goes on after a change.

**When a page is asked for.** `walk` and `resume` ask for nothing. `peek` and `next` ask for the next page only when the pages read so far have no item left to give, `limit` is not reached, and the last page read was not marked `last`. No page is asked for early or twice.

**Changes.** The first page a walk reads fixes its version. If a later page has a different version, the walk gives nothing from it. From then on `peek` and `next` return `changed` and ask for nothing. Items from pages read before the change are still given; the walk learns of a change only from a page.

`resume()` returns false and does nothing if the walk is not in this state. Otherwise it returns true, and the walk starts to read again at page 1, whose version now counts. It passes over every name that is not after the last item it gave, in alphabetical order. The `limit` counts all the items since `walk`.
