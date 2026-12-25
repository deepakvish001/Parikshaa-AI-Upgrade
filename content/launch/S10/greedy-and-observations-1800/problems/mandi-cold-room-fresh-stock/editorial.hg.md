## Samasya

**Batao `n` dino me zyada se zyada kitne crates bik sakte hain.**

```text
Input     Output
4 2 2     7
5 0 4 0
1 3 2 9
```

Din 1 par 1 crate bikta hai aur baaki 4 me se sirf 2 room me aate hain. Wo din 2 par bikte hain. Din 3 ke crates ke saath bhi yahi hota hai, to total 7 hai.

## Samasya samjho

- Din `i` par `a[i]` crates aate hain aur `b[i]` crates maange jaate hain.
- Din `i` ka crate din `i + L - 1` ke baad kharab hai.
- Raat ko zyada se zyada `C` achhe crates rehte hain.

> **Note:** Crates ek-ek karke nahi bechne. Numbers 10^9 tak jaate hain, isliye groups me kaam karo.

## Hal tak pahuncho

### Example 1: 1 crate wala room

`L = 2`, `C = 1` lo, arrivals 3 aur 0, demand 1 aur 5. Din 1 par 1 crate bikta hai aur 2 bachte hain, par room me 1 hi aata hai. Din 2 par wo 1 bikta hai. Total 2 hai.

**Kyun ye example?** Isse dikhta hai ki buyers agle din aayein tab bhi room ki limit stock barbaad kar sakti hai.

### Brute force

Umar ke hisaab se bechne aur rakhne ka har tareeka aazmao aur har state yaad rakho. States groups ke size ke saath bahut badhti hain, to ye sirf chhote input par chalta hai.

### Optimal

Do achhe crates ko compare karo. Purana wala pehle kharab hoga, to uske paas mauke kam hain. Agar koi plan aaj naya bechta hai aur purana rakhta hai, to dono ko adal-badal karne se nuksan nahi hota. Isliye sabse purana pehle becho. Room bhar jaye to bhi sabse purana phenko. Groups ko aane ke din ke kram me queue me rakho. Har din naya group jodo, aage se `b[i]` crates lo, kharab group hatao, aur aage se kaato jab tak `C` se zyada na rahein. Har group ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `cratesSold` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mandi-cold-room-fresh-stock-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse taaze crates pehle bechna, kyunki wo achhe dikhte hain. Tab purane room me hi kharab ho jaate hain.

**Jab sab cheezon ki keemat barabar ho, to jo pehle kharab hogi use pehle use karo aur phenkna ho to wahi phenko.**
