## Samasya

**Class apne objects ko number kaise de aur zinda objects, copies samet, kaise gine?**

```text
Input      Output
3 5        1
new 1 40   2
copy 1 2   3 40 3
peek 1     1
drop 2     1 3
stats
```

Parcel 1 banta hai aur 2 ke roop mein copy hota hai. `peek` value se leta hai, isliye call ke dauraan teesra parcel hota hai, phir mar jaata hai. Slot 2 drop karne ke baad ek parcel zinda hai aur teen numbers kharch ho chuke.

## Samasya samjho

- Static member class ka hota hai, sab objects ke liye ek.
- Value se pass karne par copy constructor chalta hai.

> **Note:** `peek` ki temporary copy ek number hamesha ke liye kharch kar deti hai.

## Hal tak pahuncho

### Example 1: number jo dobara nahi milta

Ek parcel banao (number 1), copy karo (number 2), pehla drop karo, ek aur banao. Naya number 3 hai, jabki zinda sirf do hain.

**Kyun ye example?** yahan live count 2 hai, isliye agla number usse nahi aa sakta.

### Brute force

Do counters class ke bahar rakho aur har command par program mein badlo. Chalta hai, par jo copy ginna bhool gaye wahan galat ho jaata hai.

### Optimal

`static` total dono constructors mein `++total` ko id banata hai. `static` live count wahan badhta aur destructor mein ghat-ta hai. Static member functions bina object ke padhte hain: `Parcel::alive()`.

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(m) hai.

Aam galti: copy constructor compiler par chhodna, jo id copy karta hai aur dono counts chhod deta hai.

**Jo class apne objects ginti hai uska copy constructor bhi ginta hai.**
