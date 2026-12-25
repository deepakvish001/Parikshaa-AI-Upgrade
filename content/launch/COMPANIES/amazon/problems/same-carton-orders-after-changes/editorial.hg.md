## Samasya

**Orders ko us carton ke hisaab se group karo jo unhe sach me chahiye, aur groups ki report do.**

```text
Input                 Output
5                     2 3 1
2 5 3 8 1
3 8 1 5 1 5 2
1 5 1
4 8 1 5 4 5 -1 9 -2
2 6 2 6 -2
```

Order 1, 2 aur 4 sab item 5 ke 3 piece aur item 8 ka 1 piece bante hain. Order 3 doosra carton hai, aur order 5 khaali hai.

## Samasya samjho

- Line ek badlaav hai, final amount nahi, isliye ek item ki lines jodni padti hain.
- `0` ya usse kam total ka matlab item hai hi nahi.
- Jis order me koi item nahi bacha, wo kahin nahi gina jaata.

> **Note:** Do slips bahut alag dikh kar bhi wahi carton maang sakti hain.

## Hal tak pahuncho

### Example 1: teen chhoti slips

Slips `4 2 4 1`, `4 3` aur `4 3 6 1 6 -1` lo. Pehli item 4 ke 2 aur phir 1 piece jodti hai. Aakhri item 6 jodti aur hataati hai. Teeno item 4 ke 3 piece bante hain, to 1 carton aur 3 orders.

**Kyun ye example?** Isme bant kar likhi quantity bhi hai aur hataaya hua item bhi, yahi do cheezein raw slips ko alag banaati hain.

### Brute force

Har dikhe carton ko list me rakho aur naye ko sabse milao. 40000 alag cartons par ye 800 million comparisons hain.

### Optimal

Har slip ko map me jodo. Positive total wale items rakho aur item number se sort karo. Barabar cartons ke liye ye list ek hi hoti hai, to ise key banao. Har key ke saath orders ki ginti aur pehla order number rakho.

## Code likho

Input padho, `packingSummary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:same-carton-orders-after-chang-run]]

Time complexity O(L log L), L is the total number of lines hai aur extra space O(L) hai.

Aam galti: lines ko jode bina sort kar dena. Tab `2 + 1` wala carton `3` wale se alag dikhta hai.

**Alag dikhne wali par same matlab wali cheezein group karni hon, to pehle sabko ek fixed form me likho.**
