## Samasya

**Weight matrix ko column by column aise round karo ki dekhe hue inputs par layer ke outputs kam se kam badlein.**

```text
Input               Output
1                   0.03250000 0.67500000 0.27500000
1 3 4 2 3           1 2 3
1.400 1.300 3.000
1 1 0
2 1 0
1 2 0
0 0 1
```

Pehla weight round hone par 0.4 khota hai. Pehle do inputs zyadatar saath aate hain, isliye doosra weight usme se 0.326 apne upar leta hai aur mark 2 par pahunchta hai. Uski apni galti badhti hai, output error 0.675 se 0.275 par girta hai.

## Samasya samjho

- Marks diye hue weights se bante hain, dead columns samet.
- λ wala mean dead columns ko 1 milne ke baad liya jaata hai.
- Code 0 ya aakhri mark par atak sakta hai, kyunki khiske hue weights row ki range se bahar ja sakte hain.

> **Note:** Outputs ka badlaav weights ke badlaav ka quadratic form hai, matrix H ke saath, jo sab rows ke liye ek hai. Isliye ek inverse poori layer ke kaam aata hai.

## Hal tak pahuncho

### Example 1: milte julte inputs wale do weights

H ke diagonal par 1 aur baaju mein 0.9 lo, λ nahi, marks whole numbers par aur weights 1.4 aur 0.2. Pehla 1 par jaata hai: gap 0.4. Inverse ki pehli row mein ratio -0.9 hai, isliye doosra weight 0.2 + 0.36 = 0.56 par jaata hai aur 1 par round hota hai. Error 0.16 + 0.64 - 2 · 0.9 · 0.32 = 0.224. Seedhi rounding 1 aur 0 deti hai, error 0.16 + 0.04 + 2 · 0.9 · 0.08 = 0.344.

**Kyun ye example?** Doosra weight apni value se aur door jaata hai, phir bhi output behtar hai.

### Brute force

Har chhote hote block ka inverse naye sire se nikalo. Ye d³ cost ke d inverses hain: 192 columns par lagbhag 1.4 billion steps, aur plain loops mein kahin zyada.

### Optimal

Ek weight tay karo aur poochho ki azaad weights kahan jaayein: quadratic ka slope zero rakhne par theek ratio `P_jk / P_jj` milta hai. Pehla azaad column tay hote hi baaki ka inverse hai `P` minus uske pehle column ka khud ke saath outer product, `P_jj` se bhaag. Yahi kadam poore inverse ke Cholesky factorisation ke kadam hain, isliye upper factor ki row j, apni diagonal entry se bhaag karke, kadam j ke ratios rakhti hai. Phir ek column par saari rows ke liye ek outer product lagta hai.

## Code likho

Input padho, `compress` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3 + r d^2) hai aur extra space O(d^2 + r d) hai.

Aam galti: Har kadam ke ratios poore inverse se padhna. Jo columns round ho chuke wo hil nahi sakte, par wo inverse unke hilne par bharosa karta hai.

**Ek ko round karo, azaad walon se theek karwao, aur tay ho chuke ko phir mat hilao.**
