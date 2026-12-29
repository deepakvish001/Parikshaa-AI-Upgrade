`k` pigments hain, `1` se `k` tak numbered, aur `n` vats hain jinme har ek me pigments ka tay mixture hai. **Aise colour orders gino jo koi bhi ek vat tootne par bhi ban sakein.**

- Vat ek number se likha jaata hai: agar vat me pigment `j` hai to uska bit `j-1` 1 hota hai.
- **Colour order** pigments ka ek non-empty set hai.
- Use banane ke liye kuch poore vats milaaye jaate hain. Sirf wahi vats le sakte hain jinme order se bahar ka koi pigment na ho, aur un sab me milkar order ka har pigment hona chahiye.
- Order **safe** hai agar koi bhi ek vat tootne ke baad bhi ban sake.
- Same mixture wale do vats do alag vats hain.

Function `safeOrders(k, vats)` likho (Python aur C me: `safe_orders`) jo safe orders ki ginti lautaye.
