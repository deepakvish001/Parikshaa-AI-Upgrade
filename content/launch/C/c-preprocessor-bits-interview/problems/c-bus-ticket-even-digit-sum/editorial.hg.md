## Samasya

**Kai tickets ke even digits ek-ek call mein kaise jodein ki ek call agle ko na bigaade?**

```text
Input       Output
3           14
4821 35 6   0
            6
```

4821 ke liye calls 1, 2, 8 aur 4 dekhti hain; odd 1 kuch nahi jodta aur baaki 14 banate hain.

## Samasya samjho

- Function ek run mein kai baar call hota hai.
- Ticket 0 ho sakta hai, aur uska score 0 hai.

> **Note:** jo bhi `static` hai wo use banane wale call ke baad bhi zinda rehta hai.

## Hal tak pahuncho

### Example 1: score wale ticket ke baad doosra ticket

Maan lo jod `static` variable mein hai. Ticket 26 usme 8 chhod deta hai. Phir ticket 4 us 8 mein 4 jodkar 12 deta hai, jabki uska apna score 4 hai. Har hissa return karne se 4 aata hai.

**Kyun ye example?** pehla call sahi hota hai, isliye akela ek test ye galti kabhi nahi dikhata.

### Brute force

Number ko string mein print karo aur uske characters par loop chalao. Chalta hai, par kaam recursion se karna hai.

### Optimal

Number 0 ho to ruk jao. Warna `% 10` se aakhri digit lo, even ho tabhi gino, aur `ticket / 10` ka score jodo. Har call apni values normal locals mein rakhta hai, isliye reset karne ko kuch nahi. Depth zyada se zyada das hai.

## Code likho

Input padho, `ticket_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d) hai aur extra space O(d) hai.

Aam galti: total ko `static` mein rakhna aur kabhi zero na karna.

**Recursion ke jawab return value se wapas lao, static variable se nahi.**
