## Samasya

**Feeders ki ranges par supply limit rakho aur range ki total kami batao.**

```text
Input     Output
4 4       5
5 3 8 6   8
1 1 3 4
2 1 4
1 2 2 0
2 1 3
```

Pehli limit 5 aur 8 ko 4 par rokti hai, to kami 1 aur 4. Baad me feeder 2 ko limit 0 milti hai aur 3 aur judta hai.

## Samasya samjho

- Nayi limit purani ki jagah leti hai, usme judti nahi.
- Jis feeder ki demand limit ke barabar ya kam hai wo 0 ginta hai, negative nahi.
- Demand fixed hai; sirf limits badalti hain.

> **Note:** Limit badh bhi sakti hai, to range ki kami ghat bhi sakti hai aur badh bhi.

## Hal tak pahuncho

### Example 1: badhai gayi limit

Demands 2, 9, 6 lo. Sab par limit 5 lagao: kami 0, 4, 1, total 5. Phir aakhri do par limit 8 lagao: kami 0, 1, 0, total 1. Sorted demands 2, 6, 9 wale node par limit 5 ho, to 5 se upar 6 aur 9 hain, jawab 15 - 2 × 5 = 5.

**Kyun ye example?** Ek demand limit ke neeche hai. Isse dikhta hai ki node ko pata hona chahiye ki kitni demands badi hain.

### Brute force

Har feeder ki limit rakho aur har operation par poori range chalo. Sabse bade size par ye 450 million steps tak jata hai.

### Optimal

Jo segment tree node update ke poora andar hai, uske saare feeders ki ek hi limit hoti hai. Uski kami `v` se badi demands par `demand - v` ka jod hai. Node ki demands ek baar sorted karke prefix sums ke saath rakh lo. Binary search batata hai ki kitni `v` se upar hain. Limit lazy tag ban jati hai, jo push hone par bachchon ke purane tag ko overwrite karti hai. Parent apne do bachchon ka jod hai. Har operation O(log² n) hai aur sorted lists O(n log n) memory leti hain.

## Code likho

Input padho, `shortage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:supply-limit-shortage-on-feede-run]]

Time complexity O((n + q · log² n) + n log n) hai aur extra space O(n log n) hai.

Aam galti: Node me sirf demands ka sum rakhna. Tab limit se neeche wale feeders negative kami dete hain.

**Jab update se node ek jaisa ho jata hai, to pehle se itna taiyaar rakho ki kisi bhi value ka jawab mil jaye.**
