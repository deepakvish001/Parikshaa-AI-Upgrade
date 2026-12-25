## Samasya

**Chhote patthar aur lambe slabs wale wo tareeke gino jinme bina ped wale har 2 by 2 block me ek poora slab ho.**

```text
Input   Output
2 2     6
..
..
```

2 by 2 chowk ke 7 tareeke hain. Sirf chaar chhote pattharon wale me beech me chaar patthar milte hain, to 6 bachte hain.

## Samasya samjho

- Jo slab block me bas thoda ghusta hai wo nahi ginta: uske dono cells andar hone chahiye.
- Ped wale block par koi niyam nahi.
- Alag jodiyan alag tareeke hain.

> **Note:** Aam tiling state sirf batati hai ki kaunse cells bhar gaye. Yahan ye bhi jaanna hai ki cell kis padosi se juda hai.

## Hal tak pahuncho

### Example 1: ek block, slab ki chaar jagah

Ek khaali block me slab left, right, upar ya neeche baith sakta hai. Jab tum neeche-right cell lagate ho, neeche wala slab tumhara apna faisla hai aur right wala upar se dikhta hai. Left wala pichhla cell hai, aur upar wala ek row pehle chuna gaya tha.

**Kyun ye example?** Isse saaf dikhta hai ki state ko kaun si chaar baatein rakhni hain.

### Brute force

Grid ko har tareeke se bharo aur ant me blocks check karo. 60 by 9 chowk ke tareeke 10^100 se bhi bahut zyada hain.

### Optimal

Cells row dar row lagao. Har column ke aakhri cell ki teen me se ek value rakho: neeche khula, neeche jaata slab, ya left padosi se juda. Ek aur bit rakho ki pichhla cell upar se dhaka tha. Naye cell ko upar se dhaka hua maan sakte ho, akela chhod sakte ho, neeche slab shuru kar sakte ho, ya akele left padosi se jod sakte ho. Jab wo khaali block poora kare, chaar slabs me se ek hona chahiye. Har cell par zyada se zyada 2 · 3^9 states hain.

## Code likho

Input padho, `countPavings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-square-slabs-no-four-c-run]]

Time complexity O(r · c · 3^c) hai aur extra space O(3^c) hai.

Aam galti: left ya upar wala slab bhool jaana, kyunki column ka aam bit pehle hi overwrite ho chuka hota hai.

**Profile DP me likho ki baad ka niyam kya poochhega, aur theek wahi store karo.**
