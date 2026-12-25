## Samasya

**Wo sabse pehla minute, dugna karke, nikalo jab saare charwahe ek point par ho sakein.**

```text
Input    Output
4 4 2    15
1 2 10
2 3 2
3 4 3
1 4 20
1 0
4 0
```

Sample 2 me sadak 5 lambi hai aur doosra charwaha 2 minute der se nikalta hai, to wo 7 aadhe minute baad milte hain.

## Samasya samjho

- Point sadak ke andar bhi ho sakta hai.
- Nikalne ka minute us charwahe ki har doori me judta hai.
- `-1` ka matlab hai ki saare charwahe jude nahi hain.

> **Note:** Poori lambai aur poore minute hone se jawab hamesha aadhe minutes ki poori ginti hota hai.

## Hal tak pahuncho

### Example 1: do charwahe aur ek sadak

8 lambi sadak, dono siron par charwahe, minute 0 aur 2 par nikalte hain. Pehle sire se x par wo x aur 2 + 8 − x par pahunchte hain. Ye x = 5 par barabar hain, to minute 5 aur print 10.

**Kyun ye example?** Dono sire 8 ya zyada dete hain, jabki sadak ke andar ki jagah 5 deti hai.

### Brute force

Har sadak ke har aadhe unit wale point ko try karo. 10^9 lambi sadkon par ye namumkin hai.

### Optimal

Har charwahe se uske minute se shuru karke Dijkstra chalao. Sadak u se v par, u se x doori par, charwaha i min(a_i + x, b_i + len − x) par pahunchta hai. Tay karo ki kaun v se aata hai: baaki u se. a ke bade se chhote order me, charwahe i se pehle wale v se aate hain, aur best x a_i + x ko unke sabse bade b plus len − x se balance karta hai. Isse (a_i + B + len) / 2 milta hai. Jab b_i maximum badhaye tab ye lo, aur gaon bhi check karo.

## Code likho

Input padho, `earliestMeeting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shepherds-meet-anywhere-on-a-r-run]]

Time complexity O(k · (n + m) log n + m · k log k) hai aur extra space O(k · n + m) hai.

Aam galti: sirf gaon dekhna, ya u aur v dono par saare charwahon ka sabse bada arrival le lena.

**Edge ke andar har insaan ek sira chunta hai; ek sire se sort karne se tay ho jaata hai kaun kaunsa.**
