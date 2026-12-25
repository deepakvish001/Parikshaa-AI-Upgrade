## Samasya

**Laal aur hare codes ko pair karo, hamesha sabse bada XOR pehle, aur saari jodiyon ki chamak jodo.**

```text
Input   Output
3       19
5 1 2
3 6 4
```

Jodi (1, 6) se 7, phir (5, 3) aur (2, 4) se 6-6 milte hain, to total 19 hai.

## Samasya samjho

- Har diya theek ek baar lagta hai.
- Jodi hamesha ek laal aur ek hare ki hoti hai.
- Niyam tay hai: zaroori nahi ki wo sabse bada possible total de.

> **Note:** Ties se farak nahi padta, kyunki chune hue XOR ke liye ek laal code ka sirf ek hara code hota hai.

## Hal tak pahuncho

### Example 1: ek badi jodi, phir bache hue

Laal 4, 5 aur hare 1, 2 lo. Har jodi 4 wale bit par alag hai, to neeche ke bits dekho: laal 4, 5 ke aakhri bits 00 aur 01, hare ke 01 aur 10. Jodiyan 5, 6, 4 aur 7 hain. Niyam 5 aur 2 leta hai, 7, phir 4 aur 1, 5. Total 12.

**Kyun ye example?** Pehla chunaav wo partner hata deta hai jo doosre diye ko bhi chahiye tha.

### Brute force

Har baar saari free jodiyan dekho. Har rang ke 40000 diyon par ye ek trillion se bhi zyada checks hain.

### Optimal

Upar wale bit par 1 wali jodi wahan 0 wali har jodi se badi hai. To ek laal node aur ek hare node par pehle alag branches match karo: (0,1) aur (1,0). Phir jo bacha wahi (0,0) aur (1,1) me match ho sakta hai. Aakhri bit par jodiyon ki ginti chhota count hai. Har call banayi jodiyan lautata hai aur dono counts utne ghatte hain. Bhare hue nodes wala call ek taraf ko khatam kar deta hai, to kaam har diye par karib 30 steps rehta hai.

## Code likho

Input padho, `pairTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:red-green-diya-brightest-first-run]]

Time complexity O(30 · n) hai aur extra space O(30 · n) hai.

Aam galti: har laal diye ko input ke kram me apna best partner chunne dena.

**Jab jodiyan sabse bade XOR se li jaayein, to do trees par saath chalo aur barabar se pehle ulti branches try karo.**
