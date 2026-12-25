## Samasya

**Zyada se zyada matches chuno jisme har agla match pichhle ke khatam hone ke kam se kam `g` minute baad shuru ho.**

```text
Input   Output
4 10    2
0 30
35 60
40 55
50 90
```

30 par khatam hone wala match lene se wo minute 40 se free hai. End time me agla 40 se 55 hai aur fit hota hai. Baaki 65 se pehle shuru hote hain, to best 2 hai.

## Samasya samjho

- Har match ek tay time block hai; wo beech me nahi ja sakti.
- Kisi bhi do grounds ke beech travel `g` minute hai.
- Theek `end + g` par shuru hona chalta hai.

> **Note:** Pehle match se pehle koi travel nahi.

## Hal tak pahuncho

### Example 1: ek lamba match, baaki chhote

`g = 1` aur matches 0 se 9, 1 se 3, 5 se 7 lo. End time ke kram me 1 se 3, 5 se 7, 0 se 9. Pehla lene par wo 4 se free, doosra lene par 8 se free, aur teesra chhoot jaata hai. Jawab 2.

**Kyun ye example?** Yahan sabse pehle shuru hone wala match sabse bura choice hai.

### Brute force

Start se sort karo aur har match ke liye saare pehle wale dekh kar sabse lambi chain nikaalo. 50000 matches par ye ek billion se zyada checks hain.

### Optimal

Jo matches pehle liye ja sakte hain unme se sabse jaldi khatam hone wala lo. Kisi aur se shuru hone wale plan me use isse badal sakte ho aur kuch nahi khoyega, kyunki baad ka sab ab bhi fit hai. Uske baad wahi sawaal un matches par hai jo `end + g` ya baad me shuru hote hain. To ek baar end se sort karo aur scan karo.

## Code likho

Input padho, `mostMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-photographer-ground-hop-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: start time ya length se sort karna. Dono me din ek hi match par kharch ho sakta hai.

**Jab har cheez ki keemat barabar ho, jaldi khatam karne wali lo.**
