## Samasya

**Overlap shares ki us table ko theek karo jo door ke boxes ko bhi aisa share deti hai jo unka hai hi nahi.**

```text
Input         Output
1             0.142857 0.000000 0.000000
2 3           0.000000 0.000000 0.500000
0 0 4 4
10 10 12 14
2 2 6 6
4 0 8 4
10 10 12 12
```

Pehle do boxes 2 by 2 ka square saajha karte hain aur 16 + 16 - 4 = 28 dhakte hain, isliye share 0.142857 hai. Door wali jodiyan 0 deti hain.

## Samasya samjho

- Row `i` pehle camera ki hai, column `j` doosre ka.
- Kinare par chhoone se saajhi width 0 hoti hai, isliye share 0 hai.
- Bina area wale boxes se kabhi 0 se division nahi hota.

> **Note:** Galti dikhne ke liye dono dishaon mein doori chahiye. Chadhe hue boxes ya aas paas ke boxes wale saare tests pass hote hain, isliye galti bachi rahi.

## Hal tak pahuncho

### Example 1: do chhote crates

Pehla box 0 0 2 2 hai aur doosra 5 6 8 7. Program width 2 - 5 = -3 aur height 2 - 6 = -4 nikalta hai. Product 12 hai, bachaav ko kuch galat nahi dikhta, aur neeche 4 + 3 - 12 = -5 aata hai. Sahi width aur height dono 0 hain.

**Kyun ye example?** Yahan dono numbers negative hain, isliye product dono ke sign chhupa leta hai.

### Brute force

Har jodi lo aur pehle poocho ki boxes kisi disha mein alag hain kya; nahi hain tabhi multiply karo. Zyada boxes par ye dheema hai, par ise negative side kabhi nahi milti.

### Optimal

Negative width ka matlab hai "itni door", isliye lambai ki tarah use hone se pehle use 0 banna chahiye. Height ke saath bhi yahi hai. Dono ko bachao, phir multiply karo. Agar sirf ek negative ho to der wala bachaav ittefaq se chal jaata hai, isi liye aas paas ke boxes theek lage.

## Code likho

Input padho, `overlap_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n) hai aur extra space O(m n) hai.

Aam galti: Sirf width ko bachana. Tab ek ke upar ek rakhe boxes ka share negative aata hai.

**Lambaiyon ko bachao, area ko nahi; aur aise boxes se test karo jo dono dishaon mein door hon.**
