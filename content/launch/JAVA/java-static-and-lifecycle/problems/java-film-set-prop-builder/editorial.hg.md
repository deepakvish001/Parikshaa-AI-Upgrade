## Samasya

**Baar baar use hone wala builder aise props kaise banaye jo banne ke waqt jaise hi rahein?**

```text
Input      Output
7          1:mask:10:red
B mask     2:mask:10:red,gold
T 1 red
X 1
T 1 gold
X 1
S 1
S 2
```

Pehla build sirf `red` ke saath hota hai. Baad mein builder mein `gold` jodna us prop tak nahi pahunchna chahiye.

## Samasya samjho

- Builder ek saadha badalne wala object hai; prop nahi.
- Ids sirf props ginti hain, banane ke dono tareekon se.

> **Note:** `Builder` `static` hai, isliye pehle kisi prop ka hona zaroori nahi.

## Hal tak pahuncho

### Example 1: ek builder, do props

`flag` ka builder shuru karo, tag `green` jodo aur build karo. `white` jodkar phir build karo. Agar dono props builder ki list share karte, to pehle card par `green,white` likha hota. Copy ke saath prop 1 mein `green` rehta hai aur prop 2 mein dono.

**Kyun ye example?** isse dikhta hai ki khatra shared list mein hai, field mein nahi.

### Brute force

Build ke waqt hi card ka text banao aur sirf wahi rakho. Safe hai, par phir `withTag` ko tag jodne ke liye string todni padti hai.

### Optimal

`Prop` mein sirf `final` fields aur private constructor hai. Nested `static class Builder` us constructor ko call kar sakti hai. `build` `new ArrayList<>(tags)` deta hai, aur `withTag` bhi jodne se pehle copy karta hai. Ids `Prop` ke `static` counter se aati hain, kyunki wo class ka hai, kisi ek prop ka nahi.

## Code likho

Ek `Prop` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * tags) hai aur extra space O(q * tags) hai.

Aam galti: ye sochna ki `final List<String> tags` kaafi hai. List mein phir bhi `add` ho sakta hai.

**Jo badal sakta hai use rakhne se pehle copy karo.**
