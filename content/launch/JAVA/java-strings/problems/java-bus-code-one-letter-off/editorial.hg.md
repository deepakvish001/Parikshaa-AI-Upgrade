## Samasya

**Padhne ki direction chunne aur ek letter hatane ke baad sabse chhota word kaunsa hai?**

```text
Input   Output
2       abc
abdc    ab
cab
```

`abdc` mein agle se bada pehla letter `d` hai, isliye `abc` bachta hai. `zzy` ko ulta padho to `y` se shuru hota hai, jo `z` se shuru hone wale har word se achha hai.

## Samasya samjho

- Theek ek letter jaana hi hai, chahe code pehle se order mein ho.
- Dono directions alag choices hain; sirf unke best results compare hote hain.

> **Note:** codes lambe hain, isliye gine chune naye strings hi ban sakte hain.

## Hal tak pahuncho

### Example 1: ulta padhne par behtar code

`decca` lo. Seedha, `d` se `e` badhta hai, phir `e`, `c` se bada hai, to `e` hatao aur `dcca` milta hai. Ulta ye `acced` hai. Wahan `e` pehla letter hai jo agle se bada hai, use hatao aur `accd` milta hai. `accd`, `dcca` se pehle aata hai, isliye wahi jawab hai.

**Kyun ye example?** result ka pehla letter sabse zyada matter karta hai, aur ulta karne se wo badal gaya.

### Brute force

Dono directions mein har position ko `deleteCharAt` se hatao aur `compareTo` se sabse chhota rakho. Har koshish poora code copy karti hai, `200000` letters ke code par lagbhag `10^10` steps.

### Optimal

Saare results ki length same hai, isliye pehla alag letter faisla karta hai. Position `i` hatane se `i` se pehle ke letters rehte hain aur `code.charAt(i + 1)` jagah `i` par aata hai. Sabse jaldi fayda us pehle `i` par hota hai jahan letter agle se bada ho. Aisa na ho to aakhri letter hatao. Ye code ke liye ek baar aur ulti copy ke liye ek baar karo, phir dono compare karo.

## Code likho

Input padho, `shortest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: akele builder par `reverse()` chala kar ummeed karna ki usmein purana order abhi bhi hai.

**`reverse` aur `deleteCharAt` builder ko badalte hain; jo baad mein chahiye uski copy rakho.**
