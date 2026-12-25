The editing computer on a film set keeps its shot lengths in arrays. Some places of an array are **holes**: nothing was ever stored there, for example `[4, , 9]`. On this computer the built-in array methods are broken.

**Write three functions that behave like the built-in methods.**
- `myMap(arr, fn)` returns a new array of the same length. At every filled index `i` it holds `fn(arr[i], i, arr)`. A hole stays a hole, and `fn` is not called for it.
- `myFilter(arr, fn)` returns a new array without holes, holding the values `arr[i]` for which `fn(arr[i], i, arr)` is true, in order.
- `myReduce(arr, fn, init)` calls `acc = fn(acc, arr[i], i, arr)` for the filled indexes from left to right and returns the last `acc`. If the call has a third argument, `acc` starts with it, **even when it is `undefined`**. If it has only two arguments, `acc` starts with the first filled value and the calls start after that index. With no third argument and no filled value, **throw a `TypeError`**.

The methods `map`, `filter`, `reduce`, `reduceRight`, `forEach`, `flat` and `flatMap` are switched off while your functions run.
