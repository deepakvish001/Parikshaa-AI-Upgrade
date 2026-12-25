## Samasya

**Jab har bed do numbers se pehchana jaaye to bed objects ke sets kaise compare karein?**

```text
Input           Output
2               3-4
3 1 2 3 4 1 2   1-2
2 3 4 5 6       5-6
1 5 6           3
1 1 2           none
                5-6
                1-2
                3
```

Day 1 par naam 1-2 aur 3-4 do objects banate hain, aur 5-6 teesra. Day 2 par wahi naam lautte hain, aur book purane objects deti hai.

## Samasya samjho

- List ke repeats `Set` khud hata deta hai, par tabhi jab objects wahi hon.
- Objects ki ginti sirf kabhi na dekhe bed par badhni chahiye.
- Har group ka order kisi ek input set jaisa hai.

> **Note:** program dino ke paar objects ginta hai, isliye book ko yaad rakhna padta hai.

## Hal tak pahuncho

### Example 1: text mein ek jaise dikhte do beds

Ward 2 bed 11 aur ward 21 bed 1 maango. Bina space jodne par dono ka text 211 aur ek object, jo galat hai. Space ke saath keys `2 11` aur `21 1` hain, to do objects milte hain.

**Kyun ye example?** key ko alag inputs ko alag batana chahiye.

### Brute force

Number pairs ki lists rakho aur har bed ko doosri list mein dhoondo. Sahi hai, par 15000 beds ki do lists par do sau million se zyada comparisons hote hain.

### Optimal

`ward no` text se frozen object tak `Map` rakho. `bed` rakha hua object deta hai ya naya banakar rakhta hai. Uske baad `Set.has` objects par chalta hai. `morning` par ek baar chal kar har bed ko "dono" ya "sirf morning" mein daalo, phir bache ke liye `night` par chalo.

## Code likho

Ek `BedBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total beds) hai aur extra space O(total beds) hai.

Aam galti: har baar naya object dena aur umeed karna ki `has` contents compare karega.

**Objects par set algebra tabhi chalta hai jab barabar ka matlab bilkul wahi object ho.**
