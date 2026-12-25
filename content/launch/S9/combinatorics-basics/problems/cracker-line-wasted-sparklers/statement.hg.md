Crackers ek line me rakhe hain aur left se right jalaaye jaate hain. Line ek string `s` hai: `1` matlab loud bomb, `0` matlab phuljhadi, aur `?` wo packet jiska label kho gaya. **`?` packets me se theek `r` bomb hain** aur baaki saare `?` packets phuljhadi hain.

Pehle jale har bomb ka dhuaan baad wali phuljhadi ko kharab karta hai. Isliye line ka **waste** un positions ke jodon `i < j` ki ginti hai jinme `i` par bomb aur `j` par phuljhadi ho.

`r` bomb packets ka har chunaav ho sakta hai. **Un saare chunaavon ke waste ka jod batao**, modulo `1000000007`.

Function `totalWaste(s, r)` likho (Python aur C me: `total_waste`) jo ye jod lautaye.
