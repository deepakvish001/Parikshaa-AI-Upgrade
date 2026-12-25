## Samasya

**Stations ranges me dhulte hain. Har station ke sabse lambe gap ko jodo, chalte hue gap ke saath.**

```text
Input      Output
4 5        19
3081       17
1 2 1 2    20
2 5 1 4
1 6 2 4
2 7 1 3
2 16 3 4
```

Minute 5 par sirf station 3 ka record apne chalte gap se bada hai. Minute 16 par stations 3 aur 4 ke gaps dono records paar kar chuke hain.

## Samasya samjho

- Record bina kisi event ke bhi badh sakta hai, bas time chalne se.
- Dhulai chalte gap ko khatam karti hai, par record rehta hai.

> **Note:** Minute 0 par har chalta gap 0 hai aur wahin se shuru hota hai.

## Hal tak pahuncho

### Example 1: ek common dhulai wale teen stations

Records 2, 4 aur 7 hain, sab minute 10 par dhule. Pehla minute 12 se badhta hai, doosra 14 se. Minute 15 par values 5, 5 aur 7 hain. Ab dhulai ke baad 5, 5 aur 7 rehte hain: pehle do ek group ban gaye hain.

**Kyun ye example?** Isse dikhta hai ki badhte records kaise milte hain aur phir apne aap kabhi alag nahi hote.

### Brute force

Ek ek station par kaam karo. Ye 450000 · 16000 = 7.2 billion steps hain.

### Optimal

Aisa block lo jiske stations ki aakhri dhulai `s` common hai. Uske saare badhte records `t - s` ke barabar hain, aur baaki sab bade hain. To badhne wale sabse chhota group hain. Uski value, ginti aur state, doosra sabse chhota record aur baaki ka jod rakho. Tab jod `t` me ek seedhi line hai, wake minute tak: `s + smallest`, ya group badh raha ho to `s + second`. Har event se pehle sirf wo blocks kholo jinka wake minute aa chuka hai. `second` par pahunchne par do groups hamesha ke liye jud jaate hain, aur isi se steps ka kharcha nikalta hai. Aise poore block ki dhulai ek hi badlav hai. Alag dhulaiyon wala block khulta hai, aur uske baad uski dhulai bhi common hoti hai.

## Code likho

Input padho, `drySpells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-time-without-cleaning-run]]

Time complexity O((n + q log n) log n) amortized hai aur extra space O(n) hai.

Aam galti: doosre group ko dekhe bina badhna shuru kar dena. Lambe gap ke baad wo bhi paar ho chuka ho sakta hai.

**Har record ke peeche mat bhaago. Bas ye rakho ki agla kab jaagega.**
