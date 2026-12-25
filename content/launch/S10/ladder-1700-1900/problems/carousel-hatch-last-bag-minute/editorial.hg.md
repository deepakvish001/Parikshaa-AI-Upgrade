## Samasya

**Zyada se zyada `k` bags ke stop badal kar sabse jaldi aakhri minute nikaalo.**

```text
Input     Output
4 5 1     7
2 2 2 4
```

Stop 2 par teen bags 2, 7 aur 12 par jaate. Ek ko stop 0 par rakhne se jaane ke minutes 0, 2, 4 aur 7 ho jaate hain, to 7 kaafi hai.

## Samasya samjho

- Stop `r` minutes `r, r+L, r+2L, ...` deta hai aur koi doosra stop ye minutes nahi deta.
- Alag stops kabhi ek minute share nahi karte, to limit sirf har stop ke minutes ki hai.
- Apne stop par raha bag `k` me nahi ginta.

> **Note:** Agar minute `T` chalta hai, to har baad ka minute bhi chalta hai.

## Hal tak pahuncho

### Example 1: do bheed wale stops

`L = 10`, `k = 2`, chaar bags stop 0 par aur chaar stop 1 par. `T = 21` tak stop 0 ke minutes 0, 10, 20 aur stop 1 ke 1, 11, 21 hain, to har stop par ek bag zyada hai. Total 2, jo allowed hai. `T = 20` tak stop 1 sirf do minute deta hai aur 3 bags zyada hote hain.

**Kyun ye example?** Moves dono stops me baantne padte hain; sirf ek ko khaali karna kaafi nahi.

### Brute force

Har bag ke liye saare stops try karo aur badlav gino. Ye `L^n` hai, sirf bahut chhote input ke liye.

### Optimal

`T` par binary search karo. Stop `r` `room = (T - r) // L + 1` bags de sakta hai, ya `T < r` ho to zero. `room` se upar wala har bag hatana padega, to inka jod `k` se zyada na ho. Hataye bags ko kahin aur khaali minute chahiye. Saare stops milkar 0 se `T` tak theek `T + 1` minutes dete hain, to `T + 1 ≥ n` ho to sabki jagah hai. Sirf un stops ko dekhna hai jin par bags hain.

## Code likho

Input padho, `lastMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:carousel-hatch-last-bag-minute-run]]

Time complexity O(n log(n · L)) hai aur extra space O(n) hai.

Aam galti: `T ≥ n - 1` wali condition bhool jaana.

**Finishing time check karne ke liye poochho ki har slot me kitna aata hai aur kitna overflow hota hai.**
