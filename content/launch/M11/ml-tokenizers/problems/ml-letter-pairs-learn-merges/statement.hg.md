Chitthiyan chhaantne wale office ko apni ek chhoti vocabulary chahiye. Wo akele symbols se shuru karta hai aur text khud batata hai ki kaunse padosi milkar ek **token** banen (token matlab aisa tukda jiska apna number ho).

Uske paas words ki list hai. Word $i$ symbols ki ek row hai, 0 se 255 tak ke poore numbers, aur wo `weights[i]` baar dikha. Ye kaam zyada se zyada `k` baar karo:

1. Word ke andar padosiyon ke har pair $(a, b)$ ka **count** nikalo: jahan bhi $a$ theek $b$ se pehle khada hai, wo jagah us word ka weight jodti hai. Jagah ek doosre par chadh sakti hain: `7 7 7` mein pair $(7, 7)$ ki do jagah hain. Koi pair ek word se doosre word mein nahi jaata.
2. Sabse bade count wala pair lo. Barabar ho to chhota $a$ lo, aur phir chhota $b$.
3. Use agla khaali number do: pehle join ko 256, phir 257, 258 aur aage. Har word mein baayein se daayein jao aur pair ki jagah naya number rakho. Jo symbol abhi use ho gaya wo dobara use nahi hota, isliye `7 7 7` ban jaata hai `256 7`.

Agar kisi word mein do tokens bache hi nahi, to pehle ruk jao.

**`learn_joins(words, weights, k)` likho.** `words` alag alag lambai ke 1-D `int64` arrays ki list hai aur `weights` ek `int64` array hai, har word ka ek number. Do cheezein return karo: shape `(r, 3)` ka integer array, jisme har join ki ek row `a, b, count` usi kram mein ho jisme join bane (count wahi jo step 1 mein mila), aur ant mein poore text ke tokens ki ginti, har word apne weight ke saath. Koi join na ho sake to array ki shape `(0, 3)` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
