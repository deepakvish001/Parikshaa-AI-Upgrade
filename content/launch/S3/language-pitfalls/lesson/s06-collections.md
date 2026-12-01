Removing or adding elements while you loop over the same collection is a classic bug in both languages.

**Java.** A for-each loop uses a hidden iterator. If you call `list.remove(...)` inside it, the next step notices the change and throws:

```text
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)
```

Worse, it does not always throw. Removing the 2nd last element ends the loop early with no error, and the last element is never checked. Fixes: `it.remove()` on an explicit `Iterator`, or `list.removeIf(x -> ...)` and `map.entrySet().removeIf(...)`.

**C++.** `v.erase(it)` makes `it` invalid, and `++it` on it is UB. The rule: `it = v.erase(it);` with no `++it` in that step, since `erase` returns an iterator to the next element. `map` and `set` work the same way. To remove many elements from a vector, use `v.erase(remove_if(...), v.end())`.

**Growing while looping.** `push_back` may move all elements of a vector to a bigger block. Then every iterator, pointer and reference into it is invalid. Loop by index, and read `v.size()` again in each step. In Java, a for-each loop that adds also throws; an index loop is fine.
