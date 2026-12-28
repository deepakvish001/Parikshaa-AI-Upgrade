## Samasya

**Har stall ke stop ke baad kitne coins aate hain, first visits par aur saari visits par average karke?**

```text
Input     Output
1         7.000000 6.000000 0.000000
3 1 0.5   7.500000 6.000000 0.000000
3
0 1 0
4 2 8
```

Stall 0 do baar dikhta hai, returns 7 aur 8 ke saath, isliye uski first-visit value 7 hai aur every-visit value 7.5.

## Samasya samjho

- Kisi stop ke coins usi stop ke return mein gine jaate hain.
- Jo walk kisi stall par nahi gayi, wo na uske sum mein kuch jodti hai na count mein.
- Ek hi stall par lagataar do stops do visits hain.

> **Note:** Yahan fair ka koi niyam pata nahi hai. Values sirf poori ho chuki walks se aati hain, isliye kuch bhi seekhne se pehle walk ka ant dekhna padta hai.

## Hal tak pahuncho

### Example 1: gamma 0.5 wali do walks

Walk 1 A, A hai, coins 4, 2: returns 5 aur 2 hain. Walk 2 B, A hai, coins 0, 6: returns 3 aur 6 hain. First-visit A (5 + 6) / 2 = 5.5 hai. Every-visit A (5 + 2 + 6) / 3 = 4.333333 hai. B dono mein 3 hai.

**Kyun ye example?** Walk 1 mein do visits hain aur walk 2 mein ek, isliye walk averages ka average, 4.75, ek alag number hota.

### Brute force

Har stop ke liye baad ke saare coins dobara jodo. 60,000 stops ki walk mein lagbhag 1.8 billion additions lagenge.

### Optimal

Kisi stop ka return uske coins aur `gamma` guna agle stop ka return hai. Ant se ek pass mein saare returns mil jaate hain. Phir har return apne stall ke sum aur count mein jaata hai, aur walk mein har stall ki pehli jagah first-visit sum ke liye ek baar aur kaam aati hai.

## Code likho

Input padho, `visit_values` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total stops) hai aur extra space O(S + L) hai.

Aam galti: Peeche se padhte hue stall jab pehli baar dikhe use rakh lena. Wo walk ki aakhri visit hai, pehli nahi.

**Returns ant se nikalo, uske baad farq sirf ginti ka hai.**
