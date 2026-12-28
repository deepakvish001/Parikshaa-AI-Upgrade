## Samasya

**Gino ki har tree ne har file kitni baar nikaali, aur use mile files ke hisse ko umeed wale hisse se milao.**

```text
Input       Output
1           1 0 3 1 0.750000
2 5 4       2 3 0 0 0.500000
2 0 2 3 2   0 1 1 1
1 1 0 1 0   0.762695
```

Pehla dher 2, 0, 2, 3, 2 hai, isliye counts 1, 0, 3, 1 hain aur chaar mein se teen files usme hain: 0.75, jo umeed ke 0.762695 ke paas hai.

## Samasya samjho

- `counts` ki har row ka jod draws ki ginti `m` hota hai.
- Share mein ek file ek hi baar ginti hai, chahe wo kitni baar aayi ho.
- `missed` column mein neeche dekhta hai: ek file, saare trees.

> **Note:** Jab `m` aur `n` barabar aur bade hon, to chance 1 - 1/e ke paas hota hai, lagbhag 0.632. Yaani har tree ek tihaai se zyada files chhod deta hai, aur unse uska test muft mein ho sakta hai.

## Hal tak pahuncho

### Example 1: chaar khet, teen draws

4 kheton mein se draws 3, 1, 3. Counts 0, 1, 0, 2 hain. Chaar mein se do alag khet, share 0.5. Chance 1 - 0.75 · 0.75 · 0.75 = 0.578125 hai.

**Kyun ye example?** Draws ki ginti kheton ki ginti ke barabar nahi hai, isliye dikhta hai ki power kaun hai aur divide kaun karta hai.

### Brute force

Har draw par chalo aur ek counter badhao, phir har counter dekho. Ye sahi hai, par 100,000 draws mein se har ek par ek Python step lagta hai.

### Optimal

Tree 0 ki file 5 aur tree 1 ki file 5 ko alag counter chahiye. Tree `k` ke saare numbers mein `k · n` jodo; ab tree aur file ki har jodi ka apna number hai. Flat list par ek hi ginti sab bhar deti hai, aur reshape rows wapas laata hai. Poori lambai maango, warna aakhri files jab kisi ne na nikaali hon to kho jaati hain.

## Code likho

Input padho, `draw_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T (m + n)) hai aur extra space O(T (m + n)) hai.

Aam galti: Jagahon ki list par 1 jodna. NumPy purani values ek hi baar padhta hai, isliye teen baar nikli file bhi ek baar hi ginti hai.

**Har jodi ko apna number do, aur ek hi ginti saare trees ka kaam kar deti hai.**
