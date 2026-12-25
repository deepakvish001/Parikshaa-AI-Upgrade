## Samasya

**Ticket `k` ki seat batao jab ek bahut bada grid ring by ring numbered hai aur har ring par disha badalti hai.**

```text
Input   Output
3 4 4   1 1
1       1 4
4       3 2
8       2 3
12
```

3 by 4 ki bahari ring me 10 tickets hain. Andar ek row me 2 seats bachti hain, to tickets 11 aur 12 row 2 ke column 2 aur 3 par hain.

## Samasya samjho

- Rows aur columns 1 se gine jaate hain.
- Odd rings pehle right jaati hain, even rings pehle neeche.
- Grid me 10^18 seats ho sakti hain, to use store kabhi nahi kar sakte.

> **Note:** Saari ginti ke liye 64-bit integers chahiye, aur JavaScript me `BigInt`.

## Hal tak pahuncho

### Example 1: 4 by 4 ka ground

Ring 1 me tickets 1 se 12 hain. Bacha hissa 2 by 2 hai aur row 2, column 2 se shuru hota hai. Ye ring 2 hai, to pehle neeche jaati hai: ticket 13 (2, 2) par, 14 (3, 2), 15 (3, 3) aur 16 (2, 3) par.

**Kyun ye example?** Isse dikhta hai ki doosri ring ulti disha me chalti hai.

### Brute force

Grid ko seat by seat chalo aur har seat yaad rakho. Ye 10^18 steps tak ho sakta hai. Ek baar me ek ring kudna bhi ek query ke liye 5 × 10^8 steps le sakta hai.

### Optimal

`d` rings hatne ke baad `(R - 2d)` guna `(C - 2d)` ka rectangle bachta hai. To ring `d` se pehle ki seats `R·C` minus uska area hain. Ye `d` ke saath badhta hai, isliye wo sabse bada `d` binary search karo jiske pehle `k` se kam seats hon. Ring ke andar ka offset bacha hua hissa hai. Akeli row ya column seedha padhi jaati hai. Warna offset ko sides ki length se clockwise kram me milao. Anticlockwise walk, clockwise walk ka diagonal mirror hai: pehle height aur width swap karo, phir result ki row aur column swap karo.

## Code likho

Input padho, `findSeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-walk-seat-finder-run]]

Time complexity O(q log(min(R, C))) hai aur extra space O(1) besides the input hai.

Aam galti: bhool jaana ki sabse andar wali ring sirf ek line ho sakti hai.

**Jo bahar hai use gino, aur ring tak chalne ke bajaye use search karo.**
