## Samasya

**Har kamre ke liye batao ki wo kitna late shuru ho ki ghar ghante T ke baad khatam na ho.**

```text
Input     Output
4 3       2 0 0 0
3 5 2 4
1 3
2 3
3 4
```

T 11 hai kyunki kamra 2, 3 aur 4 ki chain 5 + 2 + 4 ghante ki hai. Kamra 1 ghante 3 par khatam hota hai, aur kamra 3 waise bhi 5 se pehle shuru nahi hota, to kamra 1 ke paas 2 spare ghante hain.

## Samasya samjho

- Kamre ka earliest start uske pehle wale kamron ka sabse late finish hai.
- `T` poore ghar ka khatam hone ka ghanta hai.
- Spare 0 wala kamra sabse lambi chain par hai.

> **Note:** Deri baad wale kamron ka spare time bhi le sakti hai, isliye unke latest start se compare karo, earliest se nahi.

## Hal tak pahuncho

### Example 1: chain me aage jaata slack

Times 1, 1, 9 wale kamre lo aur sirf rule `1 2`. T 9 hai. Kamra 3 ka spare 0. Kamra 2 ghante 9 tak khatam ho sakta hai, to uska spare 7. Kamra 1 ghante 8 tak khatam ho sakta hai, kyunki kamra 2 ghante 8 par bhi shuru ho sakta hai, to uska bhi 7.

**Kyun ye example?** Kamra 1 ke paas 7 spare ghante hain, jabki kamra 2 uske turant baad shuru ho sakta hai. Sirf earliest start dekhte to 0 aata.

### Brute force

Har rule baar-baar lagao jab tak time badalna band ho, pehle aage phir peeche. Lambi chain me hazaaron rounds lagte hain.

### Optimal

Topological order banao. Aage chalte hue har baad wale ka start pehle wale kamron ke sabse bade finish par rakho, aur `T` yaad rakho. Ulta chalte hue kamre ka latest finish `T` rakho, aur har baad wale kamre `v` ke liye use `end[v] - t[v]` tak ghatao. Jawab `end - t - start`.

## Code likho

Input padho, `spareHours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-rooms-that-can-wait-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: agle kamre ke earliest start ko seema maan lena.

**Spare time ke liye do pass chahiye: earliest ke liye aage, latest ke liye peeche.**
