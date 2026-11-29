"2 values me bada" ko 3 baar likha dekho:

| Kiske liye | Code |
|---|---|
| `int` | `int larger(int a, int b) { return a < b ? b : a; }` |
| `double` | `double larger(double a, double b) { return a < b ? b : a; }` |
| `string` | `string larger(string a, string b) { return a < b ? b : a; }` |

Sirf type badalta hai. To hum type ko parameter bana dete hain, jaise `a` aur `b` values ke parameters hain. `T` ek type ki **jagah** (placeholder) hai. Code ek baar `T` ke saath likho, aur har use ek asli type chunta hai: `larger<int>`, `Pair<string, int>`, `Box<String>`.

2 cheezein muft milti hain:

- **Type safety.** `vector<int>` ya `List<Integer>` compile time par hi string lene se mana kar deta hai. Galti program chalne se pehle mil jaati hai.
- **Casts nahi.** Value bahar nikaalo to uska type pehle se sahi hota hai.

1 niyam hamesha lagta hai: **code type ke saath jo karta hai, type ko wo support karna chahiye.** `larger` `<` use karta hai, to `T` comparable hona chahiye. C++ me na ho to compile error milti hai. Java me tum pehle hi **bound** se bata dete ho, `<T extends Comparable<T>>`, aur tab code `compareTo` bula sakta hai.

> **Note:** Bahut purana Java code sab kuch `Object` me rakhta tha aur nikaalte waqt cast karta tha. Galat cast sirf run time par fail hota tha. Generics ne wo jaanch compile time par la di.
