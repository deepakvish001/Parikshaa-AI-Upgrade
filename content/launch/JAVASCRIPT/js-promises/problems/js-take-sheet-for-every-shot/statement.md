On a film set every camera unit sends the result of its shot. Some units use old radios that repeat a message or send two different ones.

**Write the function `reportAll(items)`.** Each entry of `items` is a number, a promise, or a **thenable**: an object with a method `then(onOk, onFail)`. Return a promise that fulfils, after **every** entry has settled, with an array of strings in the order of `items`:

- `"ok:x"` if the entry fulfilled with `x` (a number counts as fulfilled with itself),
- `"no:x"` if it rejected with `x`.

An entry settles **once**: only the first thing it says counts. A thenable may call `onOk` or `onFail` many times, may call both, may throw from `then` (that is a rejection, unless it called a callback first). Your promise never rejects. For empty `items` it fulfils with `[]`.

Do not use `Promise.all`, `allSettled`, `race` or `any`: the program removes them.
