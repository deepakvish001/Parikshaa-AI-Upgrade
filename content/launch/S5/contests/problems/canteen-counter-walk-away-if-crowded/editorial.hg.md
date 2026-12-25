## Samasya

**Batao har student ko khana kab milta hai, ya wo bheed dekhkar chala jaata hai.**

```text
Input   Output
4       6
1 5 0   9
2 3 1   -1
3 4 1   11
6 2 1
```

Student 3 ko student 1 aur 2 dikhte hain aur limit 1 hai, to wo chala jaata hai. Student 4 tab aata hai jab student 1 abhi nikla hai.

## Samasya samjho

- Ginti me serve ho raha student bhi aata hai.
- Chala gaya student koi kaam nahi jodta.
- Khaali gap ke baad counter aane ke minute se shuru hota hai.

> **Note:** Khana judne ke order me ready hota hai, to ready minute badhte hi jaate hain.

## Hal tak pahuncho

### Example 1: chhoti si bheed

Aane ke minute 10, 11 aur 14, har ek ko 4 minute, limit 1. Pehla 14 par ready. Doosra lagta hai, ready 18. 14 par pehla ja chuka, to teesre ko ek aadmi dikhta hai, wo lagta hai aur 22 par ready.

**Kyun ye example?** Teesra theek tab aata hai jab khana ready hota hai, aur yahin `<` aur `<=` alag hote hain.

### Brute force

Har aane par pehle ke saare maujood students gino. 40000 students par ye lagbhag 800 million looks hai.

### Optimal

Ready minutes ki queue rakho. Arrival `t` par aage se tab tak hatao jab tak wo `t` ya kam ho. Size `p` se zyada ho to jawab -1. Warna aakhri ready minute se, ya queue khaali ho to `t` se shuru karo, `d` jodo aur push karo.

## Code likho

Input padho, `foodMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-counter-walk-away-if-c-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: usi minute par khana le chuke student ko ginna.

**Cheezein jis order me aayin usi me jaayein, to queue kaafi hai.**
