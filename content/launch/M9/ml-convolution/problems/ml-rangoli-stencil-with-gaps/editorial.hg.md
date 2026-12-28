## Samasya

**Phaile hue chhed wali stencil ko border wale grid par rakho, stride se aage badhao, aur har position par weighted sum likho.**

```text
Input                   Output
1                       3 2
2 5 2 2 1 2 1 0 1 2 1   0 -2
1 2 3 4 5               -1 13
6 7 8 9 0               21 7
1 2
0 -1
```

1 ki border row ke saath pehli position wahan 1 aur 1 padhti hai, aur neeche wali row mein 1 ka weight 0 aur 3 ka weight -1 hai, isliye 1 + 2 + 0 - 3 = 0. Rows 1 se aur columns 2 se badhte hain, isliye 3 rows aur 2 columns milte hain.

## Samasya samjho

- Border mein `fill` hota hai; zero sirf ek tarah ka farsh hai.
- Rows aur columns ka apna apna stride, pad aur dilation hai.
- Daayein ya neeche ke kinaare par bache dots kabhi nahi padhe jaate.

> **Note:** Dilation se stencil utne hi weights ke saath door tak dekhti hai. Stride se output chhota hota hai.

## Hal tak pahuncho

### Example 1: dots ki ek row

Row 4 1 3 2 5, fill 2, pad 1, weights 1 aur 3, dilation 2, stride 2. Padded: 2 4 1 3 2 5 2. Shuruaat 0, 2 aur 4 par. Sums: 2 + 3 · 1 = 5, 1 + 3 · 2 = 7, 2 + 3 · 2 = 8.

**Kyun ye example?** Border, stride aur dilation teeno ek chhoti row par kaam karte hain, aur aakhri shuruaat daayein ka farsh padhti hai.

### Brute force

Har position ke liye har chhed par jao. 300 by 300 output aur 40 by 40 weights par 140 million se zyada steps lagte hain, plain Python mein kai seconds.

### Optimal

Loops ka kram badlo. Ek weight saari positions par un dots ko chhoota hai jo `(i * dh, j * dw)` se shuru hokar stride ke kadam se aage badhte hain. Ye padded grid ka ek slice hai. Use output ke size tak kaato, weight se multiply karo aur jodo. Python ke utne hi steps bachte hain jitne weights hain.

## Code likho

Input padho, `stencil_pass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(A B kh kw) hai, jahan output A by B numbers ka hai, sab poore arrays ke sums mein, aur extra space O(H W + A B) hai.

Aam galti: Strides ko ulte kram mein padhna. Strides barabar hon to jawab sahi aata hai, isliye alag alag strides aur aise grid se test karo jo square na ho.

**Thode se weights par loop chalao aur dher saari positions poore slices par chhod do.**
