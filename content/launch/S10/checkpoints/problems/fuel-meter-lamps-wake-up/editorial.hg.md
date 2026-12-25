## Samasya

**Gino ki 19-digit meter ke L se R tak ginne me kitne lamp bujhe se jale hote hain.**

```text
Input     Output
1         4
102 105
```

102 ke baad meter 103, 104 aur 105 dikhata hai, aur in teen steps me 1, 1 aur 2 lamp jalte hain.

## Samasya samjho

- Sirf bujhe se jalna gina jaata hai, bujhna nahi.
- Carry me ek hi litre par kai digits badalte hain, aur sab gine jaate hain.
- Aage ke zeros bhi jale hote hain, isliye 0 se 1 jaane par koi lamp nahi jalta.

> **Note:** Jawab sirf is par tika hai ki har digit kitni baar d se agle digit par jaata hai.

## Hal tak pahuncho

### Example 1: tens me ek carry

8 se 11 lo. 8 se 9 par kuch nahi jalta. 9 se 10 par units me 1 lamp jalta hai (9 se 0) aur tens me kuch nahi (0 se 1). 10 se 11 par units me kuch nahi. Total 1 hai.

**Kyun ye example?** Isme carry bhi hai, aur aise steps bhi jinme kuch nahi jalta.

### Brute force

Litre-litre karke gino. Range me 10^18 litre ho sakte hain, to ye kabhi khatam nahi hota.

### Optimal

Ek digit ki das chaalon me 0, 4, 1, 1, 2, 1, 1, 4, 0, 1 lamp jalte hain, poore round me 15. 0 se N ke beech place j q = N // 10^j baar badalta hai, to q // 10 poore rounds aur phir pehli q % 10 chaalein. Saari places jodkar F(N) milta hai. Jawab F(R) - F(L) hai.

## Code likho

Input padho, `lampsLit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fuel-meter-lamps-wake-up-run]]

Time complexity O(19 · t) hai aur extra space O(1) hai.

Aam galti: saare lamp badlaavon ko aadha karna. Bujhne aur jalne wale tabhi barabar hote hain jab dono siron par barabar lamp jale hon.

**Har guzarta number nahi, har digit ki chaalein gino.**
