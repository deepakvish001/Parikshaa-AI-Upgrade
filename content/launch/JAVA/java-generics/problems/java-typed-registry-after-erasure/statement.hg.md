Gaon ke mele ka office naam ke saath kai types ke records rakhta hai. Record uske **naam aur declared type** dono se milta hai, isliye `Integer` wala `gate` aur `String` wala `gate` do alag records hain.

**Class `Registry` likho.**

- `<T> boolean put(String name, Class<T> type, T value)` value rakhta hai. Usi naam aur type ka record replace hua ho to `true` return karta hai.
- `<T> T get(String name, Class<T> type)` us record ki value deta hai, ya record na ho to `null`.
- `boolean remove(String name, Class<?> type)` wo record hatata hai aur batata hai ki wo tha ya nahi.
- `int countOf(Class<?> type)` un records ko ginta hai jinki **value** `type` ka instance hai, chahe wo kisi bhi declared type se rakhe gaye hon.

Laaparwah caller raw `Class` use kar sakta hai, jisse compiler value check nahi karta. Tab `put` ko `ClassCastException` throw karna hai aur kuch nahi badalna.

Class ke aas paas ka program likha hua hai. Wo `Integer`, `Number`, `String` aur `List` types use karta hai. Run time par words ki list aur numbers ki list ka type ek hi hai, `List`.
