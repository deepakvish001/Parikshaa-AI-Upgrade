**"A hash map is always O(1)."** Only on average, and only when the keys spread. The worst case is O(n) per operation. With the g++ default hash, a test can force that worst case, as example 1 measured: 85500000 compares for 1000 lookups.

**"`reserve` fixes anti-hash tests."** It does not. It only chooses the bucket count early. With the plain hash, that count is still a known prime, and a test can still use its multiples. `reserve` is for speed; `SafeHash` is for safety.

**"A fixed random constant is enough."** If your hash is `mix(x + 12345)`, anyone who reads your code (in an open hack phase, for example) can compute colliding keys. Read the seed from the clock when the program starts.

**"My Java code passed small tests, so `==` on counts is fine."** Small tests have small counts, all inside the cache from −128 to 127. The bug appears only when 2 equal counts reach 128. Never compare 2 `Integer` or `Long` objects with `==`. `Long` has the same cache for −128 to 127.

**"`x * 100 + y` is a good key."** Only if y is always below 100 and x · 100 + y fits the type. Write down the largest y and the largest key before you choose W.

**"Text keys are always safe."** Only with a separator. "1" + "12" and "11" + "2" are both "112".

**"`unordered_map` is always faster than `map`."** On random data, yes, by about 2 to 5 times. On an anti-hash test the plain one is thousands of times slower. When you cannot add a safe hash, `map` or sorting is the safer choice.

**"Java `HashMap` cannot be slow."** It cannot be pushed to O(n) per lookup for `Integer`, `Long` or `String` keys, but boxing still makes it several times slower than an array. With 10^6 or more operations, think about sorting a primitive array instead.
