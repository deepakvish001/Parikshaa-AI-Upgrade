## Samasya

**Marks ke wo choices gino jinke baad har visitor ko recliner mil jaaye.**

```text
Input   Output
3       16
1 2 3
```

Recliners 1, 2, 3 aur teen visitors par 27 me se 16 choices me koi khada nahi rehta.

## Samasya samjho

- Sirf ye matter karta hai ki har recliner tak ya usse pehle kitne picks hain.
- Shart hai: har `i` ke liye `p[i]` tak kam se kam `i` picks.
- Marks `10^9` tak jaate hain, to marks par loop nahi chal sakta.

> **Note:** Aane ka order ye badalta hai ki kaun kahan baitha, ye nahi ki sab baithe ya nahi.

## Hal tak pahuncho

### Example 1: gap wale do recliners

Recliners 1 aur 4 par 16 choices hain. Choice tabhi buri hai jab koi bhi mark 1 na chune, ye 9 choices hain: ek pick mark 1 par ho to doosra 4 tak kuch bhi ho sakta hai. To 16 - 9 = 7 tareeke chalte hain.

**Kyun ye example?** Isse dikhta hai ki ginti aam taur par pehle recliner par hi kam padti hai.

### Brute force

Visitors ko gap dar gap jodo aur unki ginti yaad rakho. Ye cubic hai, 3000 par arbon steps.

### Optimal

`F(i)` pehle `i` recliners ke liye `i` visitors ke achhe choices gine. Saare `p[i]^i` choices me se wo hatao jinka pehla fail recliner `j+1` hai: chuno ki kaun se `j` aage hain, unke `F(j)` tareeke, aur baaki ke `(p[i] - p[j+1])^{i-j}`. Repeated integration ki tarah likhne par wahi ginti `n!·b_n` hai, ek seedhi O(n^2) recurrence ke saath.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-visitor-finds-a-recliner-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: barabar doori wale recliners ka formula har layout par laga dena.

**Failures ko pehli baar fail hone ki jagah se gino.**
