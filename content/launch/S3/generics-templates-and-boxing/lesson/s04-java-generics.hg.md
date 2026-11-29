Java type parameter naam ke baad rakhta hai: `class Box<T>`, `class Pair<A, B>`. Generic method use return type se pehle rakhta hai: `static <T> T first(List<T> a)`. Object banate waqt **diamond** `<>` se Java types khud bhar leta hai: `List<Integer> a = new ArrayList<>();`.

**Bound** batata hai ki `T` kya kar sakta hai. `<T extends Comparable<T>>` ka matlab "koi bhi `T` jo apni tulna kar sake", aur tabhi code `a.compareTo(b)` bula sakta hai. `Integer`, `Long`, `String` aur tumhari apni `Comparable` classes sab chalti hain.

**Type erasure, saadi bhasha me.** Compiler types se tumhara code check karta hai, phir unhe **mita** deta hai. Run time par bas 1 `ArrayList` class hoti hai, aur wo `Object` ke references rakhti hai. Jahan values bahar aati hain, wahan compiler tumhare liye casts jod deta hai. Isliye `new ArrayList<Integer>().getClass() == new ArrayList<String>().getClass()` `true` hai.

Erasure ka tumhare liye matlab:

| Erasure ki wajah se | Isliye |
|---|---|
| code ki 1 copy saare types ka kaam karti hai | code nahi badhta, C++ ki tarah nahi |
| run time par type gayab hai | `new T()` nahi, `new T[n]` nahi, `x instanceof List<Integer>` nahi |
| list `Object` references rakhti hai | type class hona chahiye, primitive nahi |

Aakhri row hi wajah hai ki **`List<int>` compile nahi hota**. `int` primitive hai: saadi 4-byte value, object nahi, to wo `Object` reference ki jagah nahi baith sakta. Tum `List<Integer>` likhte ho, aur Java har `int` ko ek `Integer` object me lapet deta hai. Yahi lapetna agle 3 sections ka vishay hai.

> **Note:** Tay ginti ki `int` values ke liye Java me ab bhi saada `int[]` hai, jo generic nahi hai aur asli `int` values rakhta hai.
