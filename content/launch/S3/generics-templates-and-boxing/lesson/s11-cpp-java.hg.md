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

**C++:** `template <typename T>` likho. Poori STL templates hai, to tumhara har `vector<int>` ya `map<string, int>` ek template hi hai. Jab template error 50 lines tak chali jaaye, to pehli `error:` line aur apni file ke naam wali `required from here` line padho; baaki library apni safaai de rahi hai.

**Java:** `List<int>` allowed nahi, `List<Integer>` likho. `Integer a = 1000, b = 1000;` se `a == b` false hota hai; `equals`, `intValue()` ya `Integer.compare` use karo. `null` ko unbox karna, aksar gayab key ke `map.get` se, NullPointerException phenkta hai. Aur `ArrayList<Integer>` `int[]` se mote taur par 4 se 5 guna memory leta hai, har value ke 4 ke muqable lagbhag 20 bytes.

> **Note:** C++ me boxing nahi hai, par templates ka apna kharch hai: har naya type code ki ek aur copy banata hai, to program file badh sakti hai, aur compile time badhta hai. Contest code ke liye isse farq nahi padta.
