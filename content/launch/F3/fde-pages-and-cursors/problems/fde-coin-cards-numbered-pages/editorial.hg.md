## Samasya

**Saare numbered pages padho aur public cards ke number return karo.**

```text
Input
2
{"pages": [[{"no": "C-104", "title": "Copper half anna", "public": true}, {"no": "C-105", "title": "Silver rupee", "public": false}], [{"no": "C-109", "title": "Gold fanam", "public": true}]]}
{"pages": []}

Output
{"asked": [1, 2, 3], "cards": ["C-104", "C-109"]}
{"asked": [1], "cards": []}
```

Case 1 mein pehle do pages C-104 aur C-109 dete hain, aur khaali page 3 loop khatam karta hai. Case 2 mein pehla page hi khaali hai.

## Samasya samjho

- Khaali page ant hai; private cards wala page ant nahi hai.
- `public` tabhi gina jaata hai jab `true` ho; field na hona matlab "abhi nahi".
- Page numbers 1 se shuru hote hain.

> **Note:** Asli kaam mein pages ki ek upar ki limit bhi rakho, taaki jo server kabhi khaali page na bheje wo tumhe hamesha uljhaaye na rakhe.

## Hal tak pahuncho

### Example 1: teen pages jinmein beech wala private hai

Page 1 ek public card deta hai, page 2 do private, page 3 ek public card, page 4 khaali hai. Chaar calls ke baad jawab mein do card hain.

**Kyun ye example?** Jo pehle filter karta hai use page 2 par "kuch nahi" dikhta hai aur wo ek hi card lekar ghar chala jaata hai.

### Brute force

Saare pages ek list mein hote to cards par ek chakkar kaafi tha. Client ke paas wo list nahi hoti: page 5 ke baare mein use maangne par hi pata chalta hai.

### Optimal

Page number 1 se badhao. Maango, aur page khud khaali ho to return karo. Warna wo cards jodo jinka `public` theek `true` hai, aur agle number par jao. Har card ek baar dekha jaata hai.

## Code likho

Input padho, `public_cards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per case, c cards hai aur extra space O(c) hai.

Aam galti: Page ko filter karke phir dekhna ki filter ki hui list khaali hai ya nahi. Test catalogue mein sab public hai to chal jaata hai, asli mein aadhe card kho jaate hain.

**Ant us cheez se tay hota hai jo aayi, us se nahi jo tumne rakhi.**
