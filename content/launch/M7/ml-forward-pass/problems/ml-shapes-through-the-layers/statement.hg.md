**Layer** neurons ka ek group hai jo sab ek hi inputs ko dekhte hain. Network layers ki ek chain hai: ek layer jo bahar deti hai, wahi agli layer andar leti hai.

Kisi array ka **shape** uski rows aur columns ki ginti hai. Hum shapes hamesha aise likhte hain:

- Input `X` ka shape `(n, d)` hai: `n` rows, har example ki ek, aur har row mein `d` numbers.
- Layer ke weights `W` ka shape `(d_in, d_out)` hai: andar aane wale har number ki ek row, har neuron ka ek column.
- Uske bias `b` ka shape `(d_out,)` hai: har neuron ka ek number.
- Uska output $Z = X W + b$ hai, code mein `Z = X @ W + b`, jiska shape `(n, d_out)` hai. Yahi `Z` agli layer ka input hai.

Layer tab **fit** hoti hai jab uska `d_in` andar aane wale columns ki ginti ke barabar ho.

**`layer_shapes(n, d, weights)` likho.** `weights` pairs `(rows, columns)` ki list hai, yaani layer 1, layer 2 aur aage ki layers ke `W` ke shapes. Layers ko kram se dekho aur jo pehli layer fit na ho, wahin ruk jao. Do cheezein return karo:

1. ek list, jisme rukne se pehle ki har layer ka ek triple ho: `(length of b, rows of Z, columns of Z)`;
2. jo layer fit nahi hoti uska number, 1 se gin kar, ya `0` agar sab layers fit hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
