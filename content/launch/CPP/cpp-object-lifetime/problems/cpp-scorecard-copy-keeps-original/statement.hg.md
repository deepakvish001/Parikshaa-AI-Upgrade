`ScoreCard` ka copy constructor aur destructor likho; iske paas runs ka array hai, har over ki ek entry. Copy **alag** honi chahiye: use badalne se original kabhi na badle.

Static member `ScoreCard::sheets` hamesha rakhe gaye run arrays ki ginti ho: diya hua constructor apne array ka `1` jodta hai, tumhara copy constructor apne ka `1` jode, aur destructor array free karke `1` ghataye.

Commands, `1` se numbered cards par:
- `try i p x`: card `i` ko **by value** bhejo, copy ke over `p` mein `x` jodo. Function ke andar copy ka total, card `i` ka total aur `sheets` print karo.
- `dup i`: card `i` ki copy naye card ki tarah rakho. Uska number aur `sheets` print karo.
- `edit i p x`: card `i` ke over `p` mein `x` jodo aur total print karo.
- `bin i`: card `i` destroy karke `sheets` print karo.

Bin hue card par command `no` print karti hai.
