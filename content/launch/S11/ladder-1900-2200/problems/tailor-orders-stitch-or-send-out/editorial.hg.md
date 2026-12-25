## Samasya

**Tay karo kaun se orders silne hain aur kis kram me, taaki nuksaan sabse kam ho.**

```text
Input     Output
4         21
2 4 100
4 1 5
1 2 100
3 1 2
```

Do chhote orders pehle silte hain. Order 4 rakhne ka kharch 6 hota jabki fee 2 hai, aur order 2 ka 7 jabki fee 5 hai.

## Samasya samjho

- Katauti finish ghante se lagti hai, isliye har rakha hua order baad wale sab orders ko peeche karta hai.
- Bheje hue order ka kharch sirf fee hai aur usme time nahi lagta.
- Ghante chhote hain, to total kaam zyada se zyada 5000 ghante hai.

> **Note:** Kise bhejna hai aur kis kram me silna hai, ye uljhe dikhte hain. Ye alag ho jaate hain.

## Hal tak pahuncho

### Example 1: do orders jinki jagah badlo

t = 10, w = 1 aur t = 1, w = 10 wale do orders rakho. Lamba pehle: 10 + 110 = 120. Chhota pehle: 10 + 11 = 21.

**Kyun ye example?** Isse dikhta hai ki rakhe kaam ka kram bahut farak daalta hai, aur niyam me t aur w dono aate hain.

### Brute force

Rakhe orders ka har set aur uska har kram try karo. 500 orders par ye namumkin hai.

### Optimal

Do padosi a aur b ki jagah badlo: a pehle tab hona chahiye jab `t[a] · w[b] < t[b] · w[a]`. To rakha hua koi bhi set badhte t/w me silta hai. Saare orders ek baar isi tarah sort karo. `best[T]` rakho: ab tak ke rakhe orders T ghante lein to sabse kam nuksaan. Har order par `best[T]`, `best[T] + f` aur `best[T - t] + w · T` me se chhota ban jaata hai. T ko upar se neeche chalao. Jawab sabse chhoti entry hai.

## Code likho

Input padho, `minCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-orders-stitch-or-send-o-run]]

Time complexity O(n · S), S is the sum of all t hai aur extra space O(S) hai.

Aam galti: jaise hi fee apni katauti se kam dikhe, order bhej dena. Rakhne se baad wale sab orders bhi peeche hote hain.

**Pehle exchange argument se kram tay karo, phir DP se choices.**
