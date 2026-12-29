**`0` se `T` tak ke wo alag minutes gino jinme shuttle platform `n` par doors khol sakti hai.** Wo depot se `0` se `d` tak kisi bhi poore minute par nikalti hai aur platforms `1` se `n` kram me jaati hai.

Platform `i` ke liye driver do me se ek track chunta hai: ride `a_i` ya `b_i` minute.

Har platform ke doors `p` kinds me se ek: `O` (khula) aur `X` (band) ki string, har minute ek character, minute `0` se shuru aur dohrati hai. Minute `x` par `len` lambai wale kind ka character `x mod len` (`0` se).

Pahunchte hi doors khule hon to turant khulte hain; warna pehle khule minute tak rukti hai. Usi minute me aage nikalti hai.

Same minute dene wale plans ek baar gino.

`doorMinutes(d, T, kinds, stops)` likho (Python aur C me: `door_minutes`) jo ye ginti lautaye.
