## Samasya

**Teen keys wale parcels priority queue se kis order mein nikalte hain?**

```text
Input     Output
6         2
A 2 500   1
A 1 900   3
A 2 500   left 0
S
S
S
```

Class 1 class 2 ko harati hai, isliye parcel 2 pehle nikalta hai. Parcel 1 aur 3 ki class aur weight same hain, to stamp faisla karta hai aur parcel 1 parcel 3 se pehle nikalta hai.

## Samasya samjho

- `R` parcel ko hatata nahi; bas use class aur weight mein barabar wale har parcel ke peeche bhej deta hai.
- Wapas bheja parcel phir bhi agla ho sakta hai, agar uski class mein utna halka koi aur parcel na ho.

> **Note:** id kabhi nahi badalti, stamp badalta hai.

## Hal tak pahuncho

### Example 1: line mein ek chakkar

Class 3 ke 40 gram ke do parcels jodo, stamps 1 aur 2. `R` parcel 1 ko nikal kar print karta hai aur stamp 3 ke saath wapas daalta hai. Ab parcel 2 ka stamp 2 hai jo 3 se chhota hai, isliye `S` parcel 2 ko serve karta hai, aur agla `S` parcel 1 ko.

**Kyun ye example?** ab id ka order aur stamp ka order alag hai.

### Brute force

List rakho aur har serve par sabse chhoti class, weight aur stamp ke liye poori list dekho. 30000 operations par ye karodon comparisons ban sakte hain.

### Optimal

`priority_queue` diye gaye order ka max-heap hai: `comp(a, b)` true matlab `a` ka darja `b` se neeche hai. Isliye "chhota pehle" ke liye comparisons mein `>` lagta hai. Pehle `cls` compare karo; barabar ho tabhi `grams`; wo bhi barabar ho tabhi `stamp`. Ye strict weak ordering hai: koi item apne aap ke baad nahi aata, aur stamps unique hain isliye heap kinhi do items ko gadbad nahi kar sakta. Har operation O(log n) ka hai.

## Code likho

Ek `ServeAfter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: tie ko `id` se todna. Jab tak koi parcel wapas na bheja jaaye, ye sahi dikhta hai.

**Comparator ki aakhri key aisi ho jo kinhi do items mein same na ho.**
