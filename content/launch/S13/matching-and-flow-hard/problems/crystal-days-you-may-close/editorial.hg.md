## Samasya

**Crystals ki sabse badi ginti batao, aur wo din jinhe band karne se ye ginti kam nahi hoti.**

```text
Input   Output
7 6     6
1 1     0111100
2 5
3 5
3 5
6 7
7 7
```

Plan din 1, 2, 3, 4, 6 aur 7 bharta hai. Din 5 khaali hai, aur din 2, 3 aur 4 ke crystals sab wahan ja sakte hain. Din 1, 6 aur 7 ke crystals nahi ja sakte, to wo din zaroori hain.

## Samasya samjho

- Din band hone par plan shuru se ban sakta hai; purana plan rakhna zaroori nahi.
- Kuch crystals har plan se bahar reh sakte hain. Tulna `M` se karo, `m` se nahi.
- Jis din ko koi crystal nahi chahta wo harmless hai.

> **Note:** Koi bhi sabse bada plan wahi nishaan deta hai. To wo plan banao jo aasaan ho.

## Hal tak pahuncho

### Example 1: do moves ki ek chain

3 din aur do crystals lo jinke windows 1-2 aur 2-3 hain. Plan unhe din 1 aur 2 par rakhta hai, aur din 3 khaali hai. Din 2 ka crystal din 3 par ja sakta hai, to din 2 harmless hai. Din 1 ka crystal din 3 tak nahi pahunchta, par uske baad din 2 par ja sakta hai. To din 1 bhi harmless hai. Jawab `2` aur `111` hai.

**Kyun ye example?** Din 1 se khaali din tak seedha raasta nahi hai. Sirf chain dikhati hai ki wo harmless hai.

### Brute force

Har din band karke phir plan banao. 60000 dinon me ye 60000 dinon ke 60000 plan hain, yaani arbon steps.

### Optimal

Har din taiyaar crystals me se sabse pehle aakhri din wala ugao; isse sabse bada plan milta hai. Busy din tabhi harmless hai jab moves ki ek chain use kisi khaali din tak le jaaye. To khaali dinon se ulta search karo: din `f` se har unmarked din mark karo jiske crystal ka `l ≤ f ≤ r` hai. Crystals ko `l` se sorted, sabse bade `r` wale tree me rakho. `r ≥ f` wala sabse left crystal hi check karna hai. Milne ke baad use nikaal do.

## Code likho

Input padho, `closableDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystal-days-you-may-close-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: Sirf ye dekhna ki crystal seedha khaali din par ja sakta hai ya nahi.

**Din tabhi hataya ja sakta hai jab moves ki ek chain use khaali din se jodti ho.**
