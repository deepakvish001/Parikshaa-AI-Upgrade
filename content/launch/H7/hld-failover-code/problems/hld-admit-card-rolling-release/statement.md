**Write `release(fleet, servers, size, extra, least)`, which puts a new version of an exam board's admit card site on its servers, batch by batch, and takes it back when errors rise.**

`servers` is a list of names. You act only through `fleet`:

- `fleet.install(server, version)` puts `"new"` or `"old"` on a server. It returns `True`, or `False` if the install failed. Only `"new"` can fail.
- `fleet.measure(names)` lets the site run for a while. It returns a list, in the order of `names`, with a tuple `(up, requests, errors)` for each server, for that while only.

**Steps**

1. Measure all servers once, before any install. Add up their requests `r` and errors `e`; ignore `up`. `r` is at least 1.
2. Take the next `size` servers in the order of the list. If fewer are left, the last batch is smaller. Install `"new"` on them, one by one. If an install fails, stop there and roll back.
3. Measure **all** servers that have the new version so far, and check the gate. If it is closed, roll back.
4. Go to step 2 until every server has the new version. The last batch is measured too. Then return `"released"`.

**The gate** is closed if any of these holds, with `R` and `E` the requests and errors of this one measure added up:

- some server is not `up`;
- `R` is less than `least`;
- `E/R` is greater than `e/r + extra/100`. Equal is fine. Compare exactly, with whole numbers: floats go wrong at the edge.

**Roll back:** install `"old"` on every server on which you tried `"new"`, also on the one that failed, the latest first. Do not measure again. Return `"rolled back"`.

**In Java, C++ and JavaScript.**

- Java and C++: `measure` returns a list of `Row` with `up`, `requests` and `errors`; in Java they are read as `row.up()`. The numbers are `long` (`long long`).
- JavaScript: `measure` returns an array of `{ up, requests, errors }`. Its plain numbers are exact only up to 2^53, and a product here can pass that: use `BigInt`.
- In Java, `release` belongs to the class `Releaser`; methods of your own go there too.
