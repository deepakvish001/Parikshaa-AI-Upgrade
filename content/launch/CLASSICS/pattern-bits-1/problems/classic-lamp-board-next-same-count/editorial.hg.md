## Samasya

**Har number ke liye utne hi ones wala sabse paas ka bada aur chhota 30-bit number nikaalo.**

```text
Input             Output
4                 9 5
6 8 7 805306368   16 4
                  11 -1
                  -1 671088640
```

6 ke do ones khisak kar upar 9 aur neeche 5 bante hain. 8 me ek lamp hai, to wo 16 ya 4 par jaata hai. 7 teen ones wala sabse chhota number hi hai.

## Samasya samjho

- Sirf ones ki jagah badalti hai; unki ginti wahi rehti hai.
- Board bit 29 par khatam hota hai, to bada pattern na bhi ho.
- Dono jawab alag alag hain, aur koi bhi `-1` ho sakta hai.

> **Note:** Call ko beech ke numbers par chalna nahi chahiye. Gap karodon ka ho sakta hai.

## Hal tak pahuncho

### Example 1: ones ke block wala ek number

`10110` lo, yaani 22. Sabse neeche wala ones ka block bits 1 aur 2 par `11` hai. Uska upar wala 1 bit 3 par jaata hai, aur doosra 1 bit 0 par girta hai, to `11001` yaani 25 milta hai.

**Kyun ye example?** Isme kadam ke dono hisse dikhte hain: ek 1 upar jaata hai, block ke baaki neeche.

### Brute force

Pehla idea hai `x` se ek ek karke upar ginna aur har number ke ones ginna, phir neeche bhi aise hi karo. Bit 28 par akele lamp ke liye ek hi sawaal me lagbhag 268 million kadam lagte hain, aur sawaal 30000 hain.

### Optimal

`low = x & -x` sabse chhota set bit hai. Ise jodne se sabse neeche wala ones ka block saaf hota hai aur block ke theek upar wala 0 set hota hai. Ab ones block ki lambai se ek kam hain. `(carried ^ x) >> 2` ko `low` se divide karne par utne hi ones neeche aa jaate hain. Chhoti taraf iska aaina hai: 30 bits palto, ones aur zeros badal jaate hain, agla bada nikaalo, phir palto. Result ko bit 30 chahiye to wo hai hi nahi.

## Code likho

Input padho, `lampNeighbours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-lamp-board-next-same-c-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: neeche jaate waqt bache hue ones ko sabse neeche rakhna. Neeche jaate waqt unhe jitna ho sake upar, khiske hue 1 ke theek neeche, rakhna hota hai.

**Ek bit ko kam se kam khiskao, phir uske neeche sab kuch aise jamao ki number paas rahe.**
