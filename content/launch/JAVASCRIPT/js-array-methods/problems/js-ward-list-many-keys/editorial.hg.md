## Samasya

**Kai fields ke order mein patients kaise return karein, ties waise hi rahein, aur original array na badle?**

```text
Input                Output
3                    meena asha ravi
ravi eye 2 40        meena ravi asha
meena ent 9 9        ravi meena asha
asha eye 9 70
2
1 urgency desc
2 ward asc age asc
```

Sample 1 mein pehli query sirf urgency dekhti hai, isliye 9 wale do patients arrival order mein rehte hain. Doosri query pehle ward dekhti hai aur age sirf ek ward ke andar. Aakhri line dikhati hai ki array ko chhua hi nahi gaya.

## Samasya samjho

- `sort` usi array ko idhar udhar karta hai jis par call ho, isliye use copy par chalao.
- Har key mein barabar matlab comparator `0` de, aur stable sort arrival order rakhta hai.

> **Note:** `desc` matlab ek comparison ka result ulta karna, poora bana hua array reverse karna nahi.

## Hal tak pahuncho

### Example 1: counter par chaar tokens

(urgency, age) wale tokens lo: A (5, 20), B (7, 30), C (5, 60), D (7, 30), aur keys urgency `desc`, age `asc`. Urgency 7 pehle: B aur D. Dono ki age 30 hai, to comparator `0` deta hai aur B, D se pehle rehta hai. Phir A aur C: urgency barabar, to age decide karti hai, 20 pehle 60 se. Answer B D A C.

**Kyun ye example?** isme poori tie, doosri key se tooti tie, aur `desc` key teeno dikhte hain.

### Brute force

Patients ko ek ek karke, arrival order mein, pehle aise patient se aage daalo jise naye ke baad aana hai. Sahi hai aur ties ka order rakhta hai, par cost O(n * n * k) hai.

### Optimal

`patients.slice()` wahi objects wala naya array banata hai. Comparator pairs par loop karta hai. Jab tak dono values barabar hain aage badhta hai. Pehle fark par -1 ya 1 deta hai, `desc` mein ulta. Loop khatam ho to `0` deta hai, aur JavaScript ka `sort` stable hai, isliye un dono ka order wahi rehta hai.

## Code likho

Input padho, `sortBy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n * k) hai aur extra space O(n) hai.

Aam galti: har key se sort karke `desc` ke liye `reverse()` chalana. Isse barabar patients ka order bhi ulta ho jaata hai.

**Pehle copy, phir key dar key compare, aur poori tie stability sambhaal legi.**
