Ek music hall ko ek taali se test kiya jaata hai. Sound `n` numbers ki list hai, har tone ka ek number; number negative bhi ho sakta hai. Deewarein har sound ko badal kar lautati hain: sound $x$ wapas $Ax$ ban kar aati hai, jahan `A` ek fixed `n × n` table hai. Wo goonj phir deewaron se takraati hai, aur aise hi chalta rehta hai.

Kuch sau goonj ke baad numbers computer ke liye bahut bade ya bahut chhote ho sakte hain. Isliye engineer sound ki sirf **shape** dekhta hai. Sound ki **loudness** uske numbers mein sabse bada **size** hai:

$$\text{loud}(x) = \max_i |x_i|$$

Pehle wo taali ko uski apni loudness se divide karta hai. Phir `k` baar ye karta hai:

1. goonj $w = Ax$ nikalo;
2. uski loudness likho, yaani **growth** $g = \text{loud}(w)$;
3. agli sound $x = w / g$ hai.

Wo sirf loudness se divide karta hai, jo kabhi negative nahi hoti. Isliye signs waise hi rehte hain jaise deewarein banati hain: sound ko khud kabhi ulta mat karna.

Agar koi goonj saari zeros ho, to uske baad hall chup hai: jawab `n` zeros ki sound aur growth `0` hai.

**`echo(A, clap, k)` likho.** `clap` length `n` ka float array hai. Aakhri sound `x` aur aakhri growth `g` return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
