## Samasya

**Test set ki jagah calls ke kinds mein baanto, phir poore season par phaili hui calls chuno.**

```text
Input
1
{"places": 4, "least": 1, "calls": [{"id": "C1", "at": "2026-07-01T09:10", "kind": "pest"}, {"id": "C2", "at": "2026-07-01T09:40", "kind": "pest"}, {"id": "C3", "at": "2026-07-02T10:00", "kind": "loan"}, {"id": "C4", "at": "2026-07-03T08:15", "kind": "pest"}, {"id": "C5", "at": "2026-07-09T12:00", "kind": "pest"}]}

Output
{"loan": ["C3"], "pest": ["C1", "C4", "C5"]}
```

Step 1 ke baad har kind ke paas ek jagah hai. Loan ki aur call nahi bachi, isliye dono khaali jagah pest ko jaati hain. Uski teen calls sorted list ki positions 0, 2 aur 3 par hain.

## Samasya samjho

- `least` un kinds ko bachata hai jo kam aate hain par galat hone par mehnge padte hain.
- `least` se chhota kind apni bachi jagah step 2 ke liye chhod deta hai.
- Positions ke liye list time se sorted honi chahiye; input sorted nahi hai.

> **Note:** Kam aane wale kinds ko ab unke hisse se zyada jagah mili hai, isliye set ka average asli calls ka average nahi raha. Har kind ka score alag bhi batao.

## Hal tak pahuncho

### Example 1: 6 pest calls, 3 water calls, 1 seed call, paanch jagah, least 1

Step 1 ke baad sabke paas ek jagah hai aur do bachi hain. Values hain pest 6 / 2 = 3 aur water 3 / 2 = 1.5, isliye pest ko ek milti hai. Ab pest 6 / 3 = 2 hai, phir bhi water se zyada, aur aakhri bhi use milti hai: 3, 1, 1.

**Kyun ye example?** Ye dikhata hai ki jagah milte hi value girti hai, aur kam aane wala kind phir bhi surakshit hai.

### Brute force

Har kind jo bhi jagah kabhi maang sakta hai use value ke saath likho, saari maang sort karo aur upar wali lo. Hisse wahi aate hain, kyunki ek kind ki apni values girti hi hain.

### Optimal

Calls ko kind se group karo aur gino. Minimum do, par ginti se zyada nahi. Phir khaali jagah par loop chalao aur har ek sabse badi value ko do, barabari par naam se. Ant mein har group ko time aur id se sort karke formula wali positions lo.

## Code likho

Input padho, `choose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + p * k) per case hai aur extra space O(n) hai.

Aam galti: Har kind ki pehli calls le lena. Numbers sahi dikhte hain, par set sirf season ke pehle dino ko jaanta hai.

**Test set ko do baar phailao: kinds par aur time par.**
