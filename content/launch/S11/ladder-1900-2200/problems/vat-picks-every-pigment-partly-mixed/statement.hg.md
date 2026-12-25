Ek dye workshop me `n` vats aur `k` pigments hain, pigments `1` se `k` tak numbered. Har vat ek number se likha jaata hai: agar vat me pigment `j` hai to uska bit `j-1` 1 hota hai. Kisi vat me koi pigment na bhi ho (saada paani), aur kai vats me same mixture ho sakta hai.

Shaded saree ke liye rangrez ek ya zyada vats ka group chunti hai aur kapda har ek me dubaati hai. Group **well shaded** hai agar 1 se `k` tak har pigment `j` ke liye:

- kam se kam ek chune hue vat me pigment `j` **ho**, aur
- kam se kam ek chune hue vat me pigment `j` **na ho**.

**Well shaded groups gino, modulo `1000000007`.** Do groups alag hain agar wo vats ka alag set chunte hain, chahe mixtures ek jaise dikhein.

Function `countPicks(k, vats)` likho (Python aur C me: `count_picks`) jo ye ginti lautaye.
