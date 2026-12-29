**Write the abstract class `Report` and its two children `SalesReport` and `AbsentReport`**, so that every report has the same frame around a body of its own.

`Report` has three methods. `title()` returns a text and `body()` returns a list of texts; both are abstract, each child writes them. `render()` is written once, in `Report`, and returns the list of lines:

- first `== title ==`
- then the lines of the body with their numbers: `1. first`, `2. second` and so on; for an empty body the one line `nothing to report`
- last `-- k lines --`, where `k` is the number of lines of the body, `0` when it is empty (also `-- 1 lines --`)

**One `render()` calls `body()` exactly once**, and every `render()` asks for it anew.

- `SalesReport()` has the title `sales`. `addSale(item, amount)` notes a sale. The body has one line `item sum` for each item, in the order in which the items were first sold.
- `AbsentReport(names)` has the title `absent`. `present(name)` notes that somebody has come; a name that is not in the list, or comes again, changes nothing. The body holds the names that have not come, in the order of the list. The list belongs to the caller, who may change it later; the report must not notice.

The program around your classes has a child of its own, `VisitsReport`, and calls `render()` on it too.

In Python the method is `add_sale`.
