## Samasya

**Har barn ka stock kaise rakhen ki report hamesha enum ke order mein aaye?**

```text
Input            Output
6                OK
add 1 MAIZE 5    WHEAT=0 MAIZE=5
add 1 WHEAT 2    NO
take 1 WHEAT 2   EMPTY
list 1
take 1 RICE 1
list 2
```

WHEAT zero tak nikal liya gaya par clear nahi hua, isliye wo abhi bhi print hota hai, aur MAIZE se pehle. RICE barn 1 mein kabhi dala hi nahi gaya, isliye wo take refuse hota hai. Barn 2 ko kuch nahi mila.

## Samasya samjho

- "List mein nahi" aur "0 kg ke saath list mein" alag states hain.
- Report ka order enum declaration se aata hai, commands ke order se nahi.
- Stock `int` ki range paar kar sakta hai, isliye `long` hai.

> **Note:** har barn ka apna map hai; `static` map dono barns ko mila dega.

## Hal tak pahuncho

### Example 1: khali crop ghar badalti hai

Barn 1 mein 7 kg BAJRA aur 2 kg RICE daalo, report `RICE=2 BAJRA=7` hai. 2 kg RICE nikalna safal hai aur `RICE=0 BAJRA=7` bachta hai. Barn 2 mein `GRAM=1` hai; usme pour karne par `RICE=0 BAJRA=7 GRAM=1` banta hai, aur barn 1 `EMPTY` batata hai.

**Kyun ye example?** isme declaration order, saath jaane wali zero entry aur khali source, teeno dikhte hain.

### Brute force

Har badlav ka ledger rakho aur jab koi poochhe tab jod lo. Jawab sahi aate hain, par 60000 commands mein har sawaal 60000 entries tak chalta hai, yaani arbon steps, jo bahut slow hai.

### Optimal

`EnumMap<Crop, Long>` sirf maujood crops rakhta hai aur unhe declaration order mein deta hai, isliye report ke liye sorting nahi chahiye. `merge(c, x, Long::sum)` crop mein jodta hai ya use banata hai. `take` kuch badalne se pehle `get` mein `null` ya kam stock check karta hai. `pourInto` har entry ke liye `other.add` call karta hai aur phir khud ko clear karta hai. Har command zyada se zyada chhe crops chhoota hai, history kitni bhi lambi ho.

## Code likho

Ek `Barn` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 6) hai aur extra space O(6) hai.

Aam galti: stock zero hote hi crop hata dena, ya names ka `TreeMap` use karna, jo BAJRA ko WHEAT se pehle rakhta hai.

**Enum keys ke liye `EnumMap`, aur uska order wahi jo tumne declare kiya.**
