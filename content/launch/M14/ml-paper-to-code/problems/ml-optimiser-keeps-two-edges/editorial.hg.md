## Samasya

**Aisa optimiser chalao jo sirf row aur column sums rakhta hai, aur uske rates, update sizes aur aakhri weights batao.**

```text
Input                 Output
1                     0.67700320 1.21655251
2 2 3                 0.73260859 0.84514240
2 0.5 1 1e-30 0.001   0.00399676 1.57077045 1.39039224 -0.43105778 -1.22630140 0.19434236
1 2 2 0 -1 1
3 0 4 1 2 0
1 1 0 0 -2 2
```

Pehle step ka decay 0 hai, isliye memory mein sirf pehle squares hain. Bani hui table se raw updates ka RMS 1.2166 aata hai, jo ghata kar RMS 1 kiye jaate hain aur rate 0.67700320 se guna hote hain.

## Samasya samjho

- Step ki ginti 1 se shuru hoti hai, isliye shuru ke zero turant mit jaate hain aur bias correction nahi chahiye.
- Stack mein har matrix ke apne do vectors hain, par clipping aur rate poore parameter ke hain.
- Clipping update ko sirf chhota karti hai.

> **Note:** m rows aur n columns ki table ke liye ye m + n numbers rakhta hai, m guna n nahi. Squared gradients agar ek column guna ek row hon, to bani hui table bilkul sahi hoti hai.

## Hal tak pahuncho

### Example 1: do rows aur do columns ki table

Pehli row mein squares 1, 3 aur doosri mein 2, 6. Row sums 4 aur 8, column sums 3 aur 9, total 12. Upar baayein ki entry 4 · 3 / 12 = 1 aur neeche daayein ki 8 · 9 / 12 = 6. Dono bilkul sahi hain.

**Kyun ye example?** Yahan doosri row pehli ki dugni hai, wahi ek case jisme do kinaare poori table sambhal lete hain.

### Brute force

Matrices, rows aur columns par loop lagao aur har formula chalao. Sahi hai aur jaanchna aasaan hai, par asli layers par Python mein dheema.

### Optimal

Rows ke liye squares ko aakhri axis par sum karo aur columns ke liye usse pehle wale axis par, aur dono averages badlo. Row vector ko aakhri axis do aur column vector ko usse pehle ek axis, guna karo, aur usi matrix ke row total se divide karo. Gradient ko root se divide karo, sab par ek RMS lo, aur clip karo. Rate step se pehle ke weights se nikalo, phir chalo.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · h · m · n) hai aur extra space O(h · (m + n)) between the steps hai.

Aam galti: Jahan text poora parameter kehta hai wahan stack ki ek matrix ka RMS lena, ya update pehle se chhota ho tab bhi threshold se divide karna.

**Do kinaare yaad rakhte hain, ek RMS bachata hai, aur weights apna step khud tay karte hain.**
