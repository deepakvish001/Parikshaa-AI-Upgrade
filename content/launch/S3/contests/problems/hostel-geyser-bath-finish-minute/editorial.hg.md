## Samasya

**Batao d minute ka bina ruke nahaana kab khatam hoga, jab geyser har w + r minute me w minute garam paani deta hai.**

```text
Input       Output
5           10
10 5 2 8    23
10 5 3 8    20
10 5 16 4   -1
4 3 0 5     12
6 2 9 3
```

Pehle sawaal me cycle 15 ki hai aur minute 2 par 8 garam minute bachte hain, bilkul kaafi, to nahaana 10 par khatam.

## Samasya samjho

- Garam periods `w + r` ke multiples par shuru hote hain aur `w` minute chalte hain.
- Nahaana ek hi garam period ke andar hona chahiye.
- `d > w` ho to jawab `-1`.

> **Note:** Nahaana theek usi minute par khatam ho sakta hai jab garam paani band hota hai.

## Hal tak pahuncho

### Example 1: garam period ke beech me ready

w = 9, r = 6, t = 34, d = 5 lo. Cycle 15 ki hai aur 34 ka remainder 4 hai, to 5 garam minute bache hain. Ye kaafi hai aur wo 39 par khatam karti hai. d = 6 ho to wo minute 45 ka wait karke 51 par khatam karti hai.

**Kyun ye example?** Ek hi minute par, ek minute ke farak wale nahaane do alag jawab dete hain.

### Brute force

Ek-ek minute aage chalo. Billion tak ki values aur 20000 sawaalon par ye bahut slow hai.

### Optimal

Pehle `d > w` check karo. Phir `p = t mod (w + r)` lo, yaani current cycle me beete minute. `p + d ≤ w` ho to jawab `t + d`. Warna agli cycle `t - p + w + r` par shuru hoti hai, aur jawab usme `d` jod kar. 64-bit numbers lo: result 4 billion ke paas ja sakta hai.

## Code likho

Input padho, `finishMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-geyser-bath-finish-minu-run]]

Time complexity O(1) per question hai aur extra space O(1) hai.

Aam galti: paani abhi garam hai isliye turant shuru karna, bina dekhe ki garam period kitna bacha hai.

**Repeat hone wale timetable me remainder lo aur ek cycle sambhalo.**
