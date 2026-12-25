## Samasya

**Kaunsi class do alag prefects ke liye ghanti bhi baja sakti hai aur register bhi rakh sakti hai?**

```text
Input          Output
4 north hall   1
R 1            new 1
M 1 7          again 1
M 1 7          bell@north+register@hall 1 1
D 1
```

Prefect 1 pehli baar ghanti bajata hai, isliye `1` print hota hai. Roll `7` pehle naya hai aur phir dobara, isliye register mein dono baar ek hi roll hai. Report mein gate `north` aur room `hall` wali judi hui duty, ek ring aur ek roll hai.

## Samasya samjho

- Ek hi object do types se dikhta hai: `Ringer` aur `Keeper`.
- Rings ki ginti aur rolls ek prefect ke hote hain, class ke nahi.
- Dobara mark kiya roll present ki ginti nahi badhata.

> **Note:** report ring mein nahi ginti jaati.

## Hal tak pahuncho

### Example 1: do prefects, ek roll

Prefect 2 do baar ghanti bajaye; jawab `1` aur phir `2` hai. Ab prefect 1 roll `8` mark kare aur prefect 2 bhi roll `8` mark kare. Dono `new 1` dete hain, kyunki har ek ka apna set hai. Prefect 1 ki report mein `0` rings hain, kyunki sirf doosre ne bajayi thi.

**Kyun ye example?** koi bhi shared field in jawabon mein turant pakda jaata.

### Brute force

Har prefect ke rolls ek list mein rakho aur jodne se pehle list mein dhoondo. Sahi hai, par har mark poori list par chalta hai.

### Optimal

Class kai interfaces implement kar sakti hai, comma se alag, aur jis method ki body nahi hai uski body dena zaroori hai. Yahan do interfaces `default duty()` dete hain, aur Java unmein se khud nahi chunta, isliye class use override karti hai. Andar `Ringer.super.duty()` aur `Keeper.super.duty()` dono versions call karte hain, jinhe aaj ka gate aur room pata hai, isliye fixed text unki jagah nahi le sakta. `HashSet` mein `add` ka result bata deta hai ki roll naya hai ya dobara.

## Code likho

Ek `Prefect` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: set ya counter ko `static` bana dena, jisse dono prefects ka register chupchaap ek ho jaata hai.

**Ek class kai roles nibha sakti hai, aur unke takraav khud suljhati hai.**
