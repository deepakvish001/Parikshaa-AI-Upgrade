**"The memory limit is 256 MB, so a 40 MB local array is fine."** No. The stack has its own, much smaller limit, usually 1 MB to 8 MB. Make the array global, or use a `vector` or `new`.

**"Recursion depth is the number of calls."** No. It is the number of calls open at the same time. A recursion that makes 2^20 calls in total can be only about 20 deep, while a chain of 10^6 calls is 10^6 deep.

**"`vector<int> v(n)` inside a function is on the stack, so it can overflow."** Only the small header is in the frame. The n elements are on the heap. (A very large n can still pass the memory limit, of course.)

**"Java has no stack overflow, because everything is on the heap."** Objects and arrays are on the heap, but every method call still pushes a frame. A recursion 10^5 deep can throw `StackOverflowError`.

**"`ArrayList<Integer>` costs the same as `int[]`."** Each element is a separate object plus a reference, about 20 bytes instead of 4. For 10^7 values that is about 200 MB instead of 40 MB.

**"10^4 is small, so a 10^4 × 10^4 table is small too."** The sizes multiply: 10^8 cells, 400 MB as `int`. Always multiply the dimensions before you declare a table.

**"A crash on the first test means my logic is wrong."** Maybe, but if it crashes even on a tiny input, look first for a big local array.
