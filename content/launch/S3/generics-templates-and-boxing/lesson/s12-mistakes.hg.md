**"`==` 2 `Integer` values ki tulna karta hai."** Ye 2 objects ki tulna karta hai. Cache ki wajah se 128 se neeche sahi dikhta hai, aur 1000 par toot jaata hai. `equals` ya `Integer.compare` use karo, ya `int` rakho.

**"`int c = map.get(key);` gayab key ke liye 0 deta hai."** `get` `null` lautata hai, aur use unbox karna NullPointerException phenkta hai. `getOrDefault(key, 0)` use karo.

**"`List<int>` bas chhota `List<Integer>` hai."** Ye compile nahi hota. Generics sirf object types lete hain.

**"`list.remove(3)` value 3 hataata hai."** `List<Integer>` par ye index 3 wala item hataata hai. `list.remove(Integer.valueOf(3))` likho.

**"Boxing muft hai."** Ye har value ke 4 ki jagah lagbhag 20 bytes hai, upar se har `add`, `get` aur `sum += x` par kaam. 10^6 aur usse zyaada values ke liye `int[]` chuno.

**"Template error ka matlab mera template galat hai."** Aksar template theek hota hai aur tumhare type me kuch kami hoti hai jo use chahiye, jaise `operator<`. `error:` line batati hai ki kya gayab hai.

**"`largerOf(3, 2.5)` `double` chun leta hai."** Deduction fail hota hai, kyunki `T` ek saath `int` aur `double` nahi ho sakta. `largerOf<double>(3, 2.5)` likho.

**"Java generics C++ templates ki tarah kaam karte hain."** Java 1 copy rakhta hai aur types erase karta hai, to `new T()` aur `new T[n]` allowed nahi, aur har `ArrayList` ki run-time class ek hi hai.
