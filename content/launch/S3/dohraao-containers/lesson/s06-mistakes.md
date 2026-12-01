1. **Picking the container first.** List the operations, then choose.
2. **`if (m[key])` as a check.** It inserts the key. Use `count`.
3. **`ms.erase(x)` for 1 copy.** It removes all of them.
4. **The heap the wrong way up.** C++ gives the largest, Java the smallest. Test on 3 values.
5. **`v.size() - 1` on an empty vector.** A huge unsigned number.
6. **Free `lower_bound` on a `set`.** O(n). Use the member.
7. **`==` on 2 `Integer` objects.** Fails outside −128 to 127.
8. **Unboxing `null` from `floorKey` or `ceiling`.** A crash when nothing fits.
9. **`list.remove(i)` meant as a value.** An `int` argument is an index.
10. **A heap for "remove any x".** Only the top is fast. Use a `multiset` or a `TreeMap` of counts.
