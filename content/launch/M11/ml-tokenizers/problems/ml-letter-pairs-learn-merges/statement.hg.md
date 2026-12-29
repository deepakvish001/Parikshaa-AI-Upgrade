BPE se chhoti vocabulary seekho: sabse zyada milne wale padosi pair ko baar baar jodkar naya **token** banao.

Words ki ek list hai. Word $i$ symbols ki row hai, 0 se 255 tak ke whole numbers, aur wo `weights[i]` baar dikha. `k` baar tak dohrao:

1. Word ke andar har padosi pair $(a, b)$ ki **count** nikaalo: jahan $a$ theek $b$ se pehle hai, har jagah us word ka weight judta hai. Jagahen overlap kar sakti hain: `7 7 7` me pair $(7, 7)$ ki do jagahen hain. Koi pair ek word se agle me nahi jaata.
2. Sabse badi count wala pair lo. Tie par chhota $a$, phir chhota $b$.
3. Use agla khaali number do: pehli joining ke liye 256, phir 257, 258 aur aage. Har word me baayein se daayein pair ko naye number se badlo. Abhi use hua symbol dobara use nahi hota, to `7 7 7` `256 7` banta hai.

Jab kisi word me do tokens na bachein, pehle hi ruk jao.

**`learn_joins(words, weights, k)` likho.** `words` alag lengths ke 1-D `int64` arrays ki list hai aur `weights` har word ke ek number wala `int64` array. **Do cheezein return karo:** `(r, 3)` shape ka integer array jisme har joining ki ek row `a, b, count` us order me ho jisme hui (count step 1 wala), aur ant me poore text ke tokens ki ginti, har word apne weight ke saath. Koi joining mumkin na ho to array ki shape `(0, 3)` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
