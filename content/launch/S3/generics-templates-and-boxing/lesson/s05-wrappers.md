Each of Java's 8 primitive types has a **wrapper class**: an object that holds 1 value of that type.

| Primitive | Wrapper | Primitive | Wrapper |
|---|---|---|---|
| `int` | `Integer` | `long` | `Long` |
| `double` | `Double` | `boolean` | `Boolean` |
| `char` | `Character` | `byte`, `short`, `float` | `Byte`, `Short`, `Float` |

**Autoboxing** turns a primitive into its wrapper without you writing it. **Unboxing** goes back. The compiler writes the calls:

| You write | The compiler makes it |
|---|---|
| `Integer x = 5;` | `Integer x = Integer.valueOf(5);` |
| `int y = x;` | `int y = x.intValue();` |
| `list.add(i);` | `list.add(Integer.valueOf(i));` |
| `sum += list.get(i);` | `sum += list.get(i).intValue();` |

So boxing hides in plain-looking lines. 2 traps come from it.

**Null unboxing.** A wrapper is a reference, so it can be `null`; an `int` cannot. Unboxing a `null` throws a **NullPointerException**. The classic case is a map lookup for a key that is not there: `int c = cnt.get("pink");` crashes, because `get` returns `null`. Use `cnt.getOrDefault("pink", 0)`, or check `containsKey` first.

**`remove` on a `List<Integer>`.** `list.remove(1)` removes the item at **index** 1, because an `int` argument picks `remove(int index)`. To remove the **value** 1, write `list.remove(Integer.valueOf(1))`.

> **Note:** A `Boolean`, `Long` or `Integer` field in your own class starts as `null`, not as `false` or 0. Use the primitive type for fields unless you really need "no value yet".
