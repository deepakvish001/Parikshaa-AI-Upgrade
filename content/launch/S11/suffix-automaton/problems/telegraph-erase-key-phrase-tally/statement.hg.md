Lata ek aisi machine par telegram type karti hai jo message ko kaagaz ki patti par dikhati hai. Shuru me patti khaali hai. Phir wo `n` keys dabati hai, jo string `keys` me di hain, left se right:

- lowercase letter us letter ko message ke end me jodta hai;
- `<` message ka aakhri letter mitata hai. Khaali message par ye kuch nahi karta.

Message ka **phrase** uske lagataar letters ka koi bhi non-empty hissa hai. Office **alag-alag** phrases ki ginti ke hisaab se paise leta hai. Barabar phrases ek hi baar gine jaate hain, chahe wo kahin bhi aayein.

**Har key dabane ke baad batao ki abhi ke message me kitne alag phrases hain.**

Function `countPhrases(keys)` likho (Python aur C me: `count_phrases`) jo ye `n` numbers kram se lautaye.
