Java ke 8 primitive types me se har ek ki ek **wrapper class** hai: ek object jo us type ki 1 value rakhta hai.

| Primitive | Wrapper | Primitive | Wrapper |
|---|---|---|---|
| `int` | `Integer` | `long` | `Long` |
| `double` | `Double` | `boolean` | `Boolean` |
| `char` | `Character` | `byte`, `short`, `float` | `Byte`, `Short`, `Float` |

**Autoboxing** primitive ko uske wrapper me badal deta hai, bina tumhare likhe. **Unboxing** waapas le jaata hai. Calls compiler likhta hai:

| Tum likhte ho | Compiler bana deta hai |
|---|---|
| `Integer x = 5;` | `Integer x = Integer.valueOf(5);` |
| `int y = x;` | `int y = x.intValue();` |
| `list.add(i);` | `list.add(Integer.valueOf(i));` |
| `sum += list.get(i);` | `sum += list.get(i).intValue();` |

To boxing saadi dikhne wali lines me chhupi rehti hai. Isse 2 jaal nikalte hain.

**Null unboxing.** Wrapper ek reference hai, to wo `null` ho sakta hai; `int` nahi ho sakta. `null` ko unbox karna **NullPointerException** phenkta hai. Aam misaal hai map me aisi key dhoondhna jo hai hi nahi: `int c = cnt.get("pink");` crash hota hai, kyunki `get` `null` lautata hai. `cnt.getOrDefault("pink", 0)` use karo, ya pehle `containsKey` check karo.

**`List<Integer>` par `remove`.** `list.remove(1)` **index** 1 wala item hataata hai, kyunki `int` argument `remove(int index)` chunta hai. **Value** 1 hataane ke liye `list.remove(Integer.valueOf(1))` likho.

> **Note:** Tumhari apni class me `Boolean`, `Long` ya `Integer` field `null` se shuru hota hai, `false` ya 0 se nahi. Fields ke liye primitive type lo, jab tak sach me "abhi koi value nahi" na chahiye.
