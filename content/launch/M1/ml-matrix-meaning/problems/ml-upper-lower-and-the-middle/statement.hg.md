Ek carpenter `n` rows aur `n` columns ka square board drill karta hai. Har chhed mein ek peg hai, aur table `A` mein pegs ki height hai (zero se kam height matlab peg andar dabi hai). **Middle** wo line hai jahan row number aur column number barabar hain.

Board ko is list ka **pehla** naam milta hai jo fit ho:

- `identity`: middle ka har number 1 hai aur baaki sab 0
- `diagonal`: middle ke bahar ke sab numbers 0 hain
- `upper`: middle ke neeche ke sab numbers 0 hain
- `lower`: middle ke upar ke sab numbers 0 hain
- `none`: upar ka kuch fit nahi hota

Heights machine ne naapi hain, isliye jo number 0 se zyada se zyada $10^{-9}$ door ho wo 0 maana jaata hai, aur jo 1 se zyada se zyada $10^{-9}$ door ho wo 1.

Pehle chaar naamon ke liye middle ke numbers ke product ka ek matlab hai: wo batata hai ki table kisi area ya volume ko kitne guna karta hai (minus sign matlab wo palat bhi jaata hai).

$$\text{size} = A_{11} \cdot A_{22} \cdot \ldots \cdot A_{nn}$$

**`board_shape(A)` likho.** `A` ek `(n, n)` float array hai. Naam aur size return karo. `none` ke liye size `0.0` hai, kyunki wahan sirf middle se size pata nahi chalta. `A` ko mat badalna.
