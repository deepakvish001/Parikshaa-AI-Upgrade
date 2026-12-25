## Samasya

**Har `k` ke liye `k`-va utarne wala porter aur uska second batao.**

```text
Input    Output
3 10 3   1 3
7 2 5    3 5
EWE      2 12
1 2 3
```

`L = 10` hai, 7 aur 5 wale porters east chalte hain, aur 2 wala west. Agar wo aar-paar chalein to seconds 3, 5 aur 12 hain. Porters kabhi jagah nahi badalte, to 7 wala pehle utarta hai, phir 5 wala, phir 2 wala.

## Samasya samjho

- `pos[i]` deewar se naapa jaata hai, aur bahar jaane ka raasta sirf `L` par hai.
- `dir` sirf shuru ki direction deta hai. Meeting aur deewar use badal dete hain.
- Sawaal `k` porters ko utarne ke order me ginta hai.

> **Note:** Bridge bahut lamba ho sakta hai, isliye second-by-second chalana bekaar hai.

## Hal tak pahuncho

### Example 1: do porters aamne-saamne

`L = 8` lo, porters 3 par (east) aur 5 par (west). Wo 1 second baad 4 par milte hain aur mud jaate hain. 5 wala porter phir east jaata hai aur second 5 par utarta hai. 3 wala porter deewar tak jaakar lautta hai aur second 13 par utarta hai.

**Kyun ye example?** Dono mudte hain, phir bhi seconds 5 aur 13 theek wahi hain jo aar-paar chalne walon ke hote.

### Brute force

Har porter ko step by step chalao aur jo milein unhe modo. `L` 1000000000 ke paas ho to billions of steps lagte hain.

### Optimal

Do porters ka wapas mudna aisa hi hai jaise do walkers aar-paar nikle aur naam badal liye. To utarne ke seconds aasaan hain: east ke liye `L - pos`, aur deewar ki wajah se west ke liye `L + pos`. Naam alag baat hai: asli porters cross nahi kar sakte, to unka order wahi rehta hai, aur sirf sabse east wala `L` tak pahunch sakta hai. Seconds ko badhte order me aur porters ko east se west sort karo, phir jodo.

## Code likho

Input padho, `leaveOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porters-closed-end-footbridge-run]]

Time complexity O((n + q) + n log n) hai aur extra space O(n) hai.

Aam galti: aar-paar maanne ke baad har porter ka apna hi walk rakhna. Seconds sahi aate hain, par naam galat.

**Barabar speed wale walkers takrayein to time ke liye naam badlo, aur naam ke liye order pakdo.**
