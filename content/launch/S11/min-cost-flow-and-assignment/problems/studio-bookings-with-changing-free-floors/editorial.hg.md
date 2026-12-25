## Samasya

**Kisi din ko overfill kiye bina sabse badi total fee wali requests accept karo.**

```text
Input       Output
5 4         115
1 2 2 1 1
1 3 60
2 2 10
3 5 45
4 5 20
```

Requests 1, 2 aur 3 se 60 + 10 + 45 = 115. Request 4 din 4 par do bookings kar deti, jahan ek floor hai.

## Samasya samjho

- `c[t]` badh bhi sakta hai aur ghat bhi, aur 0 bhi ho sakta hai.
- Request ko apne saare din chahiye.
- Floors ek jaise hain aur shift allowed hai, to sirf har din ki ginti maayne rakhti hai.

> **Note:** Agar har din ki ginti free floors ke andar hai to floors hamesha baante ja sakte hain.

## Hal tak pahuncho

### Example 1: ek lambi request banaam do chhoti

Ek floor, chaar din. Ek request chaaron din 10 me leti hai. Do aur dino 1-2 aur 3-4 ko 6 6 me leti hain. Sabse badi pehle lene par 10 milta hai aur dono ruk jaati hain. Dono chhoti 12 deti hain.

**Kyun ye example?** Ek mehengi request kai aisi requests rok sakti hai jo milkar zyada deti hain.

### Brute force

Har request accept ya refuse karo aur har din ke bache floors rakho. 200 requests par choices phat jaati hain.

### Optimal

Har free floor ko dino par chalta token socho. Khali floor din t se t + 1 free me jaata hai. Booking use l se r + 1 le jaati hai aur fee kamati hai, to us edge ki cost minus fee aur capacity 1 hai. Jis din c badhe, utne tokens source se bhejo; ghate to utne sink ko jaane do. Tab din t par khali tokens aur chalu bookings ka jod c[t] hota hai. Saare tokens le jaane ka sabse sasta tareeka sabse badi fee deta hai.

## Code likho

Input padho, `bestBookings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:studio-bookings-with-changing-run]]

Time complexity O(F · (d + k) · d), F the tokens that enter hai aur extra space O(d + k) hai.

Aam galti: har din ko sabse badi floors ginti dena, ya fee ke hisaab se greedy accept karna.

**Line par badalti capacities, badalne wale points par supply aur demand ban jaati hain.**
