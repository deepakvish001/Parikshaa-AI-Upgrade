Template dono languages me ek hi hai. Har library kya deti hai, aur kuch chhote traps, alag hain.

| zaroorat | C++ | Java |
|---|---|---|
| pehli value ≥ x | `lower_bound(b, e, x)`, ek iterator | apna `firstTrue`, ya `Collections.binarySearch` sirf bina repeats ke |
| pehli value > x | `upper_bound(b, e, x)` | `a[i] > x` ke saath apna `firstTrue` |
| dono ek saath | `equal_range(b, e, x)`, iterators ka ek pair | apne loops ki 2 calls |
| kisi bhi predicate ka first true | `partition_point(b, e, p)`, pehle p true | `IntPredicate` ya `LongPredicate` ke saath apna loop |
| values par search, array par nahi | `long long` par apna loop | `long` par apna loop |
| minus aur plus infinity | `LLONG_MIN`, `LLONG_MAX` | `Long.MIN_VALUE`, `Long.MAX_VALUE` |

**C++: iterators aur predicate ki disha.** Har library call ek iterator lautati hai; index paane ke liye `a.begin()` ghatao, aur `*it` padhne se pehle `a.end()` se compare karo. `partition_point` ko true hissa **pehle** chahiye, jo hamari "first true" wali tasveer ka ulta hai. To pehli value ≥ x ke liye `[&](int v) { return v < x; }` likho. `[&]` wala lambda apne aas-paas ke variables dekhta hai, jaise hal kiye udaharan 1 me.

**Java: ek baar likho.** `Arrays.binarySearch` x ki koi bhi copy lautata hai, to wo first ya last occurrence nahi de sakta. `firstTrue(lo, hi, ok)` ek baar `IntPredicate` ke saath likho, jaise hal kiya udaharan 1 karta hai, aur use `i -> t[i] >= x` jaise lambda se bulao. Lambda sirf un local variables ko padh sakta hai jo kabhi nahi badalte, to compiler shikaayat kare to loop variable ko pehle ek naye local me copy karo.

**Java: badi ranges ke liye `long`.** Java me array indexes `int` hote hain, par 10^18 tak ke minutes ya prices par search ko `long lo`, `long hi`, `long mid` aur `long ans` chahiye. `1000000000000000000` jaise seedhe number ke ant me `L` chahiye, warna wo compile nahi hota. C++ me `1000000000000000000LL` likho.

**Java: boxed values ko `equals` se compare karo.** Agar values `List<Long>` me rakho, to test `list.get(i) == x` objects compare karta hai, aur sirf chhoti values par chalta hai. `list.get(i).equals(x)` use karo, ya pehle `long` me unbox karo. C++ me aisa trap nahi.
