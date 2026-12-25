## Samasya

**Wo ghar gino jinka number upar ke kisi ghar ke saath plan todta hai.**

```text
Input    Output
6        2
50 2 3
30 4 5
80 6 0
20 0 0
60 0 0
45 0 0
```

60 left taraf hote hue upar wale 50 se bada hai, aur 45 right taraf hote hue 50 se chhota. To do ghar galat hain.

## Samasya samjho

- Ghar ko upar ke har ghar se jaancha jaata hai.
- Likhe hue numbers jaise hain waise hi use hote hain.
- Barabar number niyam todta hai.

> **Note:** Sirf parent aur child ki jodi jaanchna kaafi nahi, aur yahan haan-na nahi, ginti maangi gayi hai.

## Hal tak pahuncho

### Example 1: beech me ek galat ghar

10 lo, uska left child 20, aur uska left child 15. 20 galat hai kyunki use 10 se neeche hona tha. 15, 20 se neeche hai par 10 se nahi, to wo bhi galat. Jawab 2.

**Kyun ye example?** Galat 20 ko neeche wale ghar ki limit dheeli nahi karni chahiye.

### Brute force

Har ghar se pehle ghar tak upar chalo aur har jodi jaancho. Ek lambi lane me ye karib 450 million steps hain.

### Optimal

Stack se upar se gharon par jao aur do limits saath le jao. Number dono ke beech strictly na ho to ghar galat. Left child ke liye upper limit purani aur is number ka minimum hai; right child ke liye lower limit maximum hai.

## Code likho

Input padho, `wrongBoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-house-boards-in-wrong-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: min ya max ke bina limit ko parent ke number par set karna.

**Neeche jaate hue limits sirf tight hoti hain.**
