## Samasya

**Object ka total uska naam use kiye bina aur us par kuch likhe bina kaise rakho?**

```text
Input       Output
4           5
new chaat   8
give 1 5    8
give 1 3    1
ask 1
```

Dono `give` usi object par jaate hain, isliye totals 5, phir 8 hain.

## Samasya samjho

- Ek jaise dikhne wale stalls alag stalls hain.
- Rename hua stall wahi stall hai.

> **Note:** `{ ...stall }` se bani copy har property copy karti hai, aapki jodi hui bhi.

## Hal tak pahuncho

### Example 1: do chaat stalls

Chaat naam ke do stalls banao aur pehle ko 4 coupons do. Naam wali `Map` doosre par bhi 4 dikhayegi. Object wali key ho to doosre par 0 hai.

**Kyun ye example?** naam sirf ek label hai.

### Brute force

`[stall, total]` pairs ki list rakho aur `===` se dhoondho, jo sirf usi object par true hai. Sahi hai, par har call par poori list chalti hai.

### Optimal

`Map` koi bhi value key bana leta hai, aur objects ko identity se compare karta hai: do objects tabhi milte hain jab wo ek hi ho. Isliye box bas stall se total ki map hai. Rename key ke andar ki property badalta hai, object wahi rehta hai. Copy naya object hai, isliye nahi milta. `size` serve hue stalls ginta hai.

## Code likho

Input padho, `makeBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(s) hai.

Aam galti: plain object par `totals[stall]` likhna; har stall wahi text `[object Object]` ban jaata hai.

**`Map` objects ko yaad rakhta hai, unki shakal ko nahi.**
