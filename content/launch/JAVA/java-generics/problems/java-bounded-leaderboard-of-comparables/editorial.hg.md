## Samasya

**Ek hi board kaise likhein jo pumpkins ke liye, kisi bhi fasal ke liye chale aur apni entries chaudi lists ko de sake?**

```text
Input             Output
2 5               yes
pumpkin ram 5     yes
pumpkin sita 5    no
pumpkin gopal 5   yes
pumpkin meena 9   meena:9 ram:5
show p
```

Board mein do jagah hain. `ram` aur `sita` unhe bharte hain. `gopal` dono ke barabar hai aur sabse naya hai, isliye turant gir jaata hai. `meena` bhaari hai, sabse aage aati hai aur `sita` nikal jaati hai.

## Samasya samjho

- Order sirf weight se hai, isliye barabar weight sach ka tie hai.
- `copyTo` `List<Object>` aur `List<Pumpkin>` dono ke saath call hota hai.
- `Produce` wale board par `addAll` ko pumpkins ki list milti hai.

> **Note:** `merge` wahi pumpkins dobara jodta hai; board duplicates nahi hatata.

## Hal tak pahuncho

### Example 1: aakhri jagah par tie

`k = 2` lo aur weight 8 aur phir 6 ki entries. Weight 6 ki teesri entry aati hai. Hum har us entry ko paar karte hain jo kam se kam 6 ho, to jagah index 2 hai. List mein teen hain, aakhri kaat-te hain, aur wo nayi wali hai: jawab `no`.

**Kyun ye example?** barabar entries ko paar karna hi purani ko aage rakhta hai.

### Brute force

Ant mein jodo, stable sort se poori list sort karo, `k` tak kaato. `k` zyada se zyada 10 aur 2000 operations par ye tez hai, aur ties aane ke order mein rehte hain.

### Optimal

`ArrayList` ko sabse behtar pehle sorted rakho. Jodne ke liye `at` ko tab tak aage badhao jab tak `rows.get(at).compareTo(x) >= 0`, wahan daalo aur size `k` paar kare to aakhri hatao. `at < k` ho to entry reh gayi. Bound `Comparable<? super T>` zaroori hai kyunki `Pumpkin` `Produce` ki tarah compare hota hai; `? extends T` se `addAll` patli list se padhta hai aur `? super T` se `copyTo` chaudi list mein likhta hai.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: loop mein `> 0` lagana, jisse nayi entry barabar purani se aage aa jaati hai; ya `PriorityQueue` par ghoom kar sorted order ki umeed karna.

**Producer ke liye extends, consumer ke liye super.**
