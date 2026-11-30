Idea ek hi hai: ek baar likho, `T` baad me bharo. Har bhasha ise kaise karti hai, wo bahut alag hai.

| | C++ templates | Java generics |
|---|---|---|
| Syntax | function ya class se pehle `template <typename T>` | `class Box<T>`, `static <T> T f(...)` |
| Compiler kya banata hai | har use hue type ke liye code ki 1 copy | saare types ke liye 1 copy; types erase |
| Primitive types | `vector<int>` theek hai | `List<int>` compile nahi hota: `List<Integer>` |
| Run time par kharch | koi nahi | boxing, unboxing, extra objects |
| "T me < hona chahiye" | use karte waqt check, aksar lambi error | pehle hi bataya jaata hai: `<T extends Comparable<T>>` |
| `new T()`, `T[]` | allowed | allowed nahi (type erase ho chuka hai) |
| Taiyar auzaar | STL: `vector`, `map`, `set`, `sort` | Collections: `ArrayList`, `HashMap`, `TreeSet` |

**C++:** `template <typename T>` likho. STL khud templates hai. 50 lines ki template error me pehli `error:` line aur apni `required from here` line padho.

**Java:** `List<int>` allowed nahi, `List<Integer>` likho. `Integer a = 1000, b = 1000;` se `a == b` false hota hai; `equals`, `intValue()` ya `Integer.compare` use karo. `null` ko unbox karna, aksar gayab key ke `map.get` se, NullPointerException phenkta hai. Aur `ArrayList<Integer>` `int[]` se mote taur par 4 se 5 guna memory leta hai.

> **Note:** C++ templates iski jagah compile time aur program size ka kharch lete hain: har type ke liye code ki 1 aur copy.
