## Samasya

**Sheet ko table mein is tarah laana ki purane workers wahin badlein aur naye jud jaayein.**

```text
Input
1
{"table": [{"id": 1, "branch": "Pune", "code": "17", "name": "Asha Kale", "phone": "7000010017"}, {"id": 2, "branch": "Pune", "code": "18", "name": "Imran Shaikh", "phone": "7000010018"}], "sheet": [{"branch": "Pune", "code": "17", "name": "Asha Kale", "phone": "7000055555"}, {"branch": "Pune", "code": "18", "name": "Imran Shaikh", "phone": "7000010018"}, {"branch": "Nashik", "code": "4", "name": "Meena More", "phone": "7000020004"}]}

Output
{"counts": {"added": 1, "changed": 1, "same": 1}, "table": [{"branch": "Pune", "code": "17", "id": 1, "name": "Asha Kale", "phone": "7000055555"}, {"branch": "Pune", "code": "18", "id": 2, "name": "Imran Shaikh", "phone": "7000010018"}, {"branch": "Nashik", "code": "4", "id": 3, "name": "Meena More", "phone": "7000020004"}]}
```

Asha ki row ka phone badalta hai aur `id` 1 rehta hai, Imran ki row same hai, aur Meena row 3 banti hai.

## Samasya samjho

- Key ek joda hai: `branch` aur `code`.
- Hamara `id` sheet se kabhi nahi aata aur kabhi nahi badalta.
- Sheet ki har row theek ek baar gini jaati hai.

> **Note:** Database mein yahi kaam jode par unique index aur ek "insert, ya conflict par update" statement karta hai. Index na ho to ek saath chalte do import phir bhi worker ko do baar jod sakte hain.

## Hal tak pahuncho

### Example 1: do office, ek hi number

Table mein Pune 17 hai, `id` 5. Sheet kehti hai Nashik 17. Joda naya hai, isliye `id` 6 wali row judti hai. Agli line phir Nashik 17 kehti hai, phone alag hai. Ab joda pata hai, isliye sirf phone badalta hai.

**Kyun ye example?** Do line mein dono trap dikhte hain: ek hi number, aur wo worker jo pehle naya hai aur phir jaana hua.

### Brute force

Sheet ki har row ke liye poora table dekho. 60 rows mein kuch nahi, par 40,000 workers aur utni hi lambi sheet ho to har subah ek arab se zyada comparisons hain.

### Optimal

Ek baar jode se row tak ka dict banao. Sheet ki har row usmein dekho, phir jodo, badlo ya chhod do. Nayi row table mein bhi jaati hai aur dict mein bhi, aur sabse bada `id` 1 se badhta hai.

## Code likho

Input padho, `apply_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + s) per case hai aur extra space O(r + s) hai.

Aam galti: Purani row delete karke nayi insert karna. Naam sahi dikhte hain, par `id` naya hai, aur purane se judi har shift kho jaati hai.

**Unki key se dhoondho, apna id rakho.**
