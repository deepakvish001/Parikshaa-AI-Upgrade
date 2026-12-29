Class `Registry` likho, jahan record **name aur declared type dono** se milta hai: `Integer` wala `gate` aur `String` wala `gate` do records hain.

- `<T> boolean put(String name, Class<T> type, T value)`: value rakho. Same name aur type ka record replace hua ho to `true`.
- `<T> T get(String name, Class<T> type)`: us record ki value, ya `null`.
- `boolean remove(String name, Class<?> type)`: record hatao aur batao tha ya nahi.
- `int countOf(Class<?> type)`: wo records jinki **value** `type` ka instance hai, declared type kuch bhi ho.

Laaparwah caller raw `Class` use kar sakta hai, to compiler value check nahi karta. Tab `put` `ClassCastException` throw kare aur kuch na badle.

Program `Integer`, `Number`, `String` aur `List` use karta hai. Run time par words ki list aur numbers ki list ka type ek hi, `List`, hai.
