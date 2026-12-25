Ek feeder line par `n` poles ek line me hain, aur pole `1` substation ke paas hai. Har pole par ek voltage meter hai. Substation se door jaate hue voltage **upar** nahi jaana chahiye. Poles `j` aur `j+1` ke beech ka span **galat** hai agar `j+1` ki reading `j` ki reading se strictly badi hai.

Control room `q` messages sambhalta hai:
- `1 i x`: pole `i` ka meter ab `x` dikhata hai.
- `2 l r`: un galat spans ko gino jinke dono poles `l..r` ke andar hain.

**Type 2 ke har message ka jawab do.** Function `risingJoints(n, volt, ops)` likho (Python aur C me: `rising_joints`) jo ye counts kram se lautaye.
