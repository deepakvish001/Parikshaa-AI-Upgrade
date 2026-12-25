## Samasya

**Ring par sabse bada load aur us load wale pieces ki ginti batao.**

```text
Input   Output
8 3     2 2
1 3
8 2
2 6
```

Pehli ride pieces 1 aur 2 cover karti hai, doosri 8 aur 1, teesri 2 se 5. Pieces 1 aur 2 do-do baar use hote hain.

## Samasya samjho

- Har ride ring ki ek arc hai, aur pehle uski direction tay karni hoti hai.
- Arc piece n se piece 1 me ja sakti hai.
- Ring me ek arab pieces ho sakte hain, to har ek ka counter nahi rakh sakte.

> **Note:** Lambai barabar ho to a se b tak clockwise raasta liya jaata hai.

## Hal tak pahuncho

### Example 1: ek ride jo start paar karti hai

12 stops ki ring lo aur rides 11 se 2 aur 1 se 4. Pehli pieces 11, 12 aur 1 cover karti hai, doosri 1, 2 aur 3. Sirf piece 1 ka load 2 hai.

**Kyun ye example?** Isme wo arc dikhti hai jise ring ke start par kaatna padta hai.

### Brute force

Har piece ko har guest ke saath check karo. Ek arab pieces aur 50000 guests par ye kabhi khatam nahi hoga.

### Optimal

a se b tak clockwise gino. Agar wo aadhi ring se zyada nahi, to arc a se shuru hoti hai, warna b se, doosri lambai ke saath. Arc ke start par +1 aur end par -1 lagao, aur piece n par arc kaato. Marks sort karo. Do paas wale marks ke beech load fix hai, to poori width ginti me jodo.

## Code likho

Input padho, `busiestPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-shuttle-busiest-road-piec-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: marks ke beech ke hisson ko ginna, unke andar ke road pieces ko nahi.

**Jab line lambi ho par badlaav kam, to sirf badlaav rakho.**
