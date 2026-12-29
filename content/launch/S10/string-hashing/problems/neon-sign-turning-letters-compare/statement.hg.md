Ek signboard par `n` akshar ek kataar me hain. Ek akshar ko ek baar ghumane par `a` se `b`, `b` se `c` ban jaata hai, aur `z` wapas `a` ho jaata hai. Do tarah ke events hote hain.

- `1 l r k`: position `l` se `r` tak ka har akshar `k` baar ghumaya jaata hai.
- `2 a b len`: `a` se shuru hone wale `len` aksharon ke block ko `b` se shuru hone wale `len` aksharon ke block se milao.

**Doosre tarah ke har event ke liye print karo:**

- `2` agar dono blocks bilkul ek jaise padhe jaate hain;
- `1` agar wo alag hain par poore doosre block ko kisi ek tay ginti se ghumane par wo pehle jaisa ho jaata hai;
- warna `0`.

Function `signAnswers(n, sign, events)` likho (Python aur C me: `sign_answers`) jo ye numbers kram se lautaye.
