## Samasya

**Wo din gino jo theek pichhle din se zyada garm the.**

```text
Input               Output
6                   3
30 32 32 29 31 35
```

Din hain 30, 32, 32, 29, 31 aur 35. Temperature 30 se 32, 29 se 31 aur 31 se 35 badhta hai, to ginti 3 hai.

## Samasya samjho

- Numbers din ke kram me aate hain, har din ka ek.
- Sirf padosi din milaye jaate hain.
- Ek hi din ho to milane ko kuch nahi, isliye jawab 0 hai.

> **Note:** Barabar ka matlab warmer nahi. Comparison strictly greater hona chahiye.

## Hal tak pahuncho

### Example 1: ek chhota hafta

Din lo 12, 15, 11, 11 aur 18. 12 ko pichhla din maan kar shuru karo. 15 zyada hai, to ginti 1. 11, 15 se kam hai, to kuch nahi badalta. Agla 11 barabar hai, to phir kuch nahi badalta. 18, 11 se zyada hai, to ginti 2 ho jaati hai.

**Kyun ye example?** Isme badhna, ghatna aur barabar jodi, teeno ek-ek baar aate hain.

### Brute force

Saare temperature ek list me rakho aur har padosi pair check karo. Ye sahi hai, par aise numbers store karta hai jinki dobara zaroorat nahi padti.

### Optimal

Pehla temperature pichhle din ki tarah padho aur count 0 rakho. Har agle din aaj ki value padho. Agar wo pichhli se badi hai to ek jodo. Phir pichhli value ko aaj wali bana do. Ek pass aur do variables kaafi hain.

## Code likho

Input padho, `warmerDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:days-warmer-than-the-day-befor-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: loop ke andar pichhli value update karna bhool jaana. Tab har din pehle din se milta hai.

**Ek kadam peeche dekhna ho to ek variable saath lekar chalo.**
