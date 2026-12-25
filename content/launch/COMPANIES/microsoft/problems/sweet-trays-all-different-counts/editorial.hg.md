## Samasya

**Saari bhari trays me alag ginti karo aur keemat sabse kam khoo.**

```text
Input   Output
3       8
3 3 3
2 5 4
```

Numbers 3, 2 aur 1 keemat 5, 4 aur 2 wali trays ko milte hain. Aakhri do trays 1 aur 2 pieces khoti hain, 4 aur 4 rupaye ke, total 8.

## Samasya samjho

- Tray ko kisi bhi chhote number tak ghataya ja sakta hai, 0 bhi.
- Sirf bhari trays ko alag hona hai.
- Nuksaan nikale gaye pieces gunaa us tray ki keemat hai.

> **Note:** Counts bahut bade hain, isliye har number par nahi chal sakte; koi wait na kare to koodo.

## Hal tak pahuncho

### Example 1: do sasti trays ke neeche ek mehngi

Counts 6, 6, 5 aur prices 2, 1, 9 lo. Number 6 pehli do trays le sakti hain, to keemat 2 wali 6 rakhti hai. Number 5 ab doosri ya teesri le sakti hai: keemat 9 wali 5 rakhti hai. Number 4 keemat 1 wali ko milta hai, jo 2 pieces khoti hai. Nuksaan 2 hai.

**Kyun ye example?** Isse dikhta hai ki zyada pieces wali tray hamesha bade number ki haqdaar nahi hoti.

### Brute force

Har tray ke liye har aakhri ginti aazmao. Ye bahut badi power ki tarah badhta hai aur sirf chhote cases me chalta hai.

### Optimal

Har number ko ek seat samjho. Tray apne count tak ki seats le sakti hai. Seats bade se chhote chalo aur jiska count kam se kam seat jitna hai use keemat wale max-heap me rakho. Seat sabse mehngi ko do. Kisi aur ko dene se nuksaan kabhi kam nahi hota, kyunki mehngi tray ko bade number se zyada fayda hai. Heap khaali ho to agle count par koodo.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-trays-all-different-coun-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: trays ko zyada pieces se kam ki taraf lena aur keemat bhool jaana.

**Upar se har value usko do jo eligible hai aur uske bina sabse zyada khota hai.**
