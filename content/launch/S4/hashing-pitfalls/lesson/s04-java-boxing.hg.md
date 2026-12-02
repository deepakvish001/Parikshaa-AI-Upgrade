Java ke collections objects rakhte hain. `HashMap<Integer, Integer>` number 5 nahi rakh sakta; wo 5 wala ek `Integer` object rakhta hai. `int` ko `Integer` me badalna **boxing** hai, aur jab bhi tum object ki jagah `int` dete ho, Java ye tumhare liye kar deta hai. Iske 2 kharche aur 1 jaal hain.

**Memory aur time.** Har `Integer` ya `Long` lagbhag 16 se 24 bytes ka object hai, aur har map entry lagbhag 32 se 48 bytes ka ek aur object. 2 · 10^5 entries kai MB leti hain, aur har `get` kuch pointers ke peeche jaata hai. `HashMap<Long, Integer>` kuch 10^5 operations tak theek hai; 10^7 ke liye array use karo ya `long[]` sort karo.

**Integer cache ka jaal.** Boxing `Integer.valueOf(v)` bulaata hai. −128 se 127 tak ke v ke liye ye cache se 1 shared object deta hai; kisi aur v ke liye naya object banata hai. 2 objects par `==` poochhta hai "kya ye same object hai?", ye nahi ki "kya ye same value hai?". To:

```java
Integer a = 127, b = 127;   // a == b is true: the same cached object
Integer c = 128, d = 128;   // c == d is false: 2 different objects
```

Ye bug counting code me achhe se chhupta hai. `if (cntA.get(x) == cntB.get(x))` 2 `Integer` objects compare karta hai. Chhote tests par har count 128 se neeche hai, to ye chal jaata hai. Bade test par 500 ke 2 counts barabar hote hain, `==` false kehta hai, aur tumhe Wrong Answer milta hai. `.equals` se compare karo, ya pehle unbox karo: `int p = cntA.get(x);` ya `cntA.get(x).intValue()`. Hal kiya udaharan 3 dono natije saath-saath dikhaata hai.

**Java ka HashMap g++ ki tarah kyun nahi phatta.** 3 wajahein. Uske table ka size 2 ki power hai, prime nahi. Wo hash ko use karne se pehle mix karta hai (`h ^ (h >>> 16)`), aur `Long.hashCode` number ke 2 halves ko aapas me mod deta hai. Aur Java 8 se, jab 1 bucket me 8 se zyaada keys aa jaati hain (kam se kam 64 ke table me), wo us bucket ki list ko balanced tree bana deta hai, to compare ho sakne wali keys, jaise `Integer`, `Long` aur `String`, ke liye kharab bucket bhi har lookup me O(log n) leta hai. Barabar `hashCode` wali haath se bani `String` keys (jaise "Aa" aur "BB") ab bhi hoti hain, aur unme tree ka O(log n) plus lambe string compares lagte hain, par O(n) nahi.

> **Note:** `HashMap<Integer, Integer>` anti-hash slowdown se safe hai par boxing se nahi. Uska jaal values par `==` hai, aur uska kharcha memory hai.
