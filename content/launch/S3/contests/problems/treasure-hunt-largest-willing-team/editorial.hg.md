## Samasya

**Sabse bada team size batao jo kam se kam utne students ko manzoor ho.**

```text
Input   Output
5       3
1 3
2 5
4 5
3 4
3 3
```

Size 3 ke liye chaar students tayyaar hain. Size 4 aur 5 ke liye sirf teen aur do, to jawab 3 hai.

## Samasya samjho

- Size `k` tab kaam karta hai jab kam se kam `k` ranges me `k` ho.
- Team `n` se badi kabhi nahi ho sakti.
- Extra tayyaar students ko bas chuna nahi jaata.

> **Note:** Kaam karne wale sizes lagataar hona zaroori nahi: size 1 fail ho sakta hai aur size 4 chal sakta hai.

## Hal tak pahuncho

### Example 1: achhe sizes ke beech gap

Chaar students sab ki range 4 se 4 hai. Size 1, 2 aur 3 kisi ko manzoor nahi. Size 4 chaaron ko manzoor hai, to jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki pehle bure size par rukna galat hai, aur binary search bhi.

### Brute force

Har size ke liye manzoor karne wale students gino. 50000 students par ye karib 2.5 billion checks hain.

### Optimal

Sirf size 1 se `n` tak matter karte hain. Har range ke liye `lo` par 1 jodo aur `min(hi, n) + 1` par 1 ghatao; `n` se upar shuru hone wali ranges chhodo. 1 se `n` tak running sum har size ki ginti deta hai, aur `count ≥ k` wala aakhri size jawab hai.

## Code likho

Input padho, `biggestTeam` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-hunt-largest-willing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: size par binary search lagana, jabki ek achha size chhote sizes ko achha nahi banata.

**Binary search se pehle check karo ki property sach me monotonic hai.**
