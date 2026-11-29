2 objects par `==` poochhta hai "kya ye **ek hi object** hain?", ye nahi ki "kya inme ek hi value hai?". `Integer` ek object hai, to:

```java
Integer a = 127, b = 127;
System.out.println(a == b);       // true: both come from the cache
Integer c = 1000, d = 1000;
System.out.println(c == d);       // false: 2 different objects
System.out.println(c.equals(d));  // true: same value
System.out.println(c == 1000);    // true: c is unboxed, 2 ints are compared
```

**127 aur 1000 me farq kyun.** `Integer.valueOf`, jise autoboxing bulata hai, -128 se 127 tak ke taiyar `Integer` objects ka ek **cache** rakhta hai. 127 ki har boxing wahi cached object lautati hai, to `==` sanyog se true aata hai. 1000 cache ke bahar hai, to har boxing naya object banati hai, aur `==` false hai. Java ke niyam kehte hain ki cache kam se kam -128 se 127 tak ho, aur default yahi hai. Ek JVM option upar ki seema badha sakta hai, jo `==` par kabhi bharosa na karne ki 1 aur wajah hai.

`Long`, `Short` aur `Byte` yahi range cache karte hain, `Character` 0 se 127 tak, aur `Double` aur `Float` kuch cache nahi karte. `new Integer(5)` hamesha naya object banata tha; Java 9 se ye **deprecated** hai, to `Integer.valueOf` ya saadi boxing use karo.

**Ye khatarnaak kyun hai.** Sample tests chhote numbers use karte hain, cache `==` ko sahi dikhata hai, aur tum submit kar dete ho. Phir 1000 jaise scores wala hidden test fail hota hai. Ilaaj:

- 2 wrappers ke liye `a.equals(b)` (`null.equals(...)` phir bhi phenkta hai);
- `a.intValue() == b.intValue()`, ya `Integer.compare(a, b) == 0`;
- sabse achha: jahan ho sake values `int` me rakho.

Saath hi, `equals` type bhi check karta hai: `Long.valueOf(5).equals(5)` false hai, kyunki 5 `Integer` me box hota hai.

**Hal kiya udaharan 2: barabar padosi aur word count.** List 1000, 1000, 7, 7, 1000, 300 me barabar padosiyon ke 2 jode hain. Java unhe `equals` se ginta hai; `==` se 1 print hota, kyunki 1000 ki 2 copies alag objects hain jabki 7 ki 2 copies ek cached object baant-ti hain. Phir word count: C++ `cnt[w]++` gayab key ko 0 se shuru karta hai, aur Java `getOrDefault` use karta hai, to "pink" dhoondhne par crash ki jagah 0 print hota hai.
