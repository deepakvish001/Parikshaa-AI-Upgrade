## Samasya

**Bag me dibbe bharo, aur har istemaal ki kism ka ek pouch gino.**

```text
Input     Output
2 6       6
2 3 2 1
2 4 1 2
```

Pehli kism ke do dibbe aur pouch 5 gram ke hain aur 6 dete hain, isse behtar kuch nahi.

## Samasya samjho

- Kism chhodi ja sakti hai, tab uska pouch kuch nahi wazan karta.
- Pouch ek baar lagta hai, har dibbe par nahi.
- Stock dibbon ki ginti ko rokta hai.

> **Note:** Pouch sirf ye badalta hai ki jawab kahan likha jaaye; pehle wazan par window waisi hi rehti hai.

## Hal tak pahuncho

### Example 1: pouch jo chunav badal deta hai

10 ka bag aur wazan 3, value 5, pouch 4 wale dibbe: ek dibba 7 ka, do 10 ke, to value 10. Pouch 5 ho to sirf ek dibba aata hai.

**Kyun ye example?** Isse dikhta hai ki dibbe kitne bhi hon, pouch jagah ek hi baar leta hai.

### Brute force

Har kism ki har ginti try karo. 100 kismon par plans phat padte hain.

### Optimal

Ek kism ke liye new[x] ya old[x] hai, ya k = 1 se c tak old[x − q − k·w] + k·p ka best. y = x − q rakho. Cells y − k·w ka w se remainder same hai. Us remainder par unhe j = 0, 1, 2 number do. Tab value pichhle c numbers j' me sabse badi old − j'·p, plus j·p hai. Ghatti keys wali queue wo maximum constant time me deti hai. Use y + q par likho.

## Code likho

Input padho, `bestFood` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ration-tins-with-one-pouch-run]]

Time complexity O(n · W) hai aur extra space O(W) hai.

Aam galti: pouch ko har dibbe ka hissa maanna, ya use do baar jodna.

**Kism ka ek baar wala kharcha sirf jawab ki jagah khiskata hai; sliding window wahi rehti hai.**
