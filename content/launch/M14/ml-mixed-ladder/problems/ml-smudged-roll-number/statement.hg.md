Answer sheet par baarish gir gayi aur roll number dhundhla ho gaya. Ek padhne wali machine ne uski `n` jagahon mein se har ek ko dekha aur 0 se 9 tak har digit ka chance diya. Jagahein ek doosre par tiki nahi hain, isliye poore number ka chance uske digits ke chances ka product hai.

Office ek rule se madad karta hai. Jagah $i$ ka ek tay weight $w_i$ hai, aur aaj tak diya gaya har roll number $d_1 d_2 \ldots d_n$ ye maanta hai:

$$(w_1 d_1 + w_2 d_2 + \ldots + w_n d_n) \bmod m = r$$

Number ko **possible** kaho agar wo rule maane aur uska chance 0 se upar ho. Roll number 0 se shuru ho sakta hai; usme hamesha `n` digits hote hain.

**`read_roll(chance, weight, m, r)` likho.** `chance` ka shape `(n, 10)` hai, jahan `chance[i][d]` jagah `i` par digit `d` ka chance hai, aur `weight` ka shape `(n,)` hai. Teen cheezein return karo:

1. **sabse likely possible number** ke `n` digits;
2. uske chance ka natural log;
3. hum kitne **sure** hain: uska chance divide **saare** possible numbers ke chances ka sum.

Agar do numbers ke chances ke logs mein `0.000000001` se kam farq ho, to wo barabar likely maane jaate hain; tab chhota number jeetta hai. Agar koi number possible nahi hai, to `None` return karo.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
