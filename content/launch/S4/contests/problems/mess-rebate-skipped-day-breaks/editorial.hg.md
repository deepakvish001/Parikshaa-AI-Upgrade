## Samasya

**Un skip dinon ko gino jo aise break me hain jisme kam se kam k skip din hain.**

```text
Input      Output
8 3        3
SSHSESSE
```

Register apne E wale dinon par `SSHS` aur `SS` me toot-ta hai. Pehle hisse me 3 baar S hai aur k 3 hai, to 3 din refund hote hain. Doosre hisse me 2 hain, jo kam hain.

## Samasya samjho

- Break sirf `E` se khatam hota hai.
- `H` ko chhod do: wo k me nahi ginta aur kabhi refund nahi hota.
- Register ke end wale break ke baad `E` nahi hota, phir bhi wo ginta hai.

> **Note:** Register ko har E par kate hue tukdon ki tarah socho. Har tukde ka faisla alag hota hai.

## Hal tak pahuncho

### Example 1: theek k, aur ek kam

k = 2 aur register `SHSESE` lo. Pehle break me S, H, S hai: do skip din, jo theek k hai, to dono refund. Doosre break me ek S hai, to kuch nahi. Jawab 2 hai.

**Kyun ye example?** Isme break ke andar holiday hai aur ek break ek din se chhota hai.

### Brute force

Har skip din se dono taraf nazdeeki E tak jao aur beech ke S gino. 100000 dinon ka ek lamba break ho to ye karib 10 billion steps hai.

### Optimal

Dinon par ek baar chalo aur current break ke skip dinon ka counter rakho. S par 1 jodo. H par kuch nahi badalta. E break band karta hai: counter kam se kam k ho to total me jodo, phir use 0 karo. Aakhri din ke baad khula break bhi aise hi band karo; string ke end me ek extra E jodne se ye bina naye code ke ho jaata hai.

## Code likho

Input padho, `rebateDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-rebate-skipped-day-breaks-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: register E par khatam na ho to aakhri break ko bhool jaana.

**Jab tukde kisi nishaan se kat-te hain, to aakhri nishaan ke baad wala tukda mat bhoolo.**
