## Samasya

**Feeder se uncha sabse chhota khet number batao, ya 0 print karo.**

```text
Input         Output
6             5
9 7 8 7 8 9
```

Khet 2, 3 aur 4 apne feeder se unche nahi. Khet 5 ki unchai 8 hai aur uske feeder, khet 2, ki 7, to jawab 5 hai.

## Samasya samjho

- `height` ko tree ki tarah padhte hain: khet `i`, khet `i // 2` ke neeche hai.
- Sirf khet aur uske apne feeder ko compare karte hain, do padosiyon ko kabhi nahi.
- Ek hi khet ho to check karne ko kuch nahi, jawab 0 hai.

> **Note:** Jab koi khet niyam nahi todta, to sabse uncha khet number 1 hota hai. Ye niyam poori list ko sorted nahi banata.

## Hal tak pahuncho

### Example 1: aisi list jo sorted nahi par theek hai

Unchaiyan 9, 4, 8, 3, 2, 7 lo. Khet 2 (4) aur khet 3 (8), 9 ke neeche hain. Khet 4 (3) aur 5 (2), 4 ke neeche. Khet 6 (7), 8 ke neeche. Koi joda kharaab nahi, to jawab 0 hai, chahe list upar neeche hoti ho.

**Kyun ye example?** Isse dikhta hai ki list me padosiyon ko compare karne se galat jawab aata.

### Brute force

Har khet ko feeder maan kar khet 2p aur 2p + 1 dekho, saare kharaab khet jama karo aur sabse chhota lo. Ye bhi O(n) hai, par ek extra list rakhta hai.

### Optimal

Pehle ko chhod kar har khet ka ek feeder hai, `i // 2`. Kheton ko number ke kram me check karo. Feeder se strictly uncha pehla khet hi sabse chhota kharaab khet hai, to use turant lautao.

## Code likho

Input padho, `firstHighField` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:terrace-field-higher-than-feed-run]]

Time complexity O(n) hai aur extra space O(1) beyond the input hai.

Aam galti: khet ki jagah feeder lautana, ya `>=` lagana, jo barabar unchai ko bhi reject karta hai.

**Array me rakhe tree ko check karne ke liye har item ko ek baar uske parent se compare karo.**
