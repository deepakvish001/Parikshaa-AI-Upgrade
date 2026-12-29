Jab judge kisi ek seat ki taraf jhukta ho (position bias), to har pair seats badalkar do baar dikhakar naye chat helper ka fair win share nikaalo.

`n` sawaal aur `J` judges hain. **Round 1** me naya helper seat 1 par aur purana seat 2 par; **round 2** me seats badli hui. `round1` aur `round2` ki shape `(J, n)` hai. Har verdict `1` ya `2` (jeetne wali seat), tie ke liye `0`, ya judge ne jawab na diya to `-1`.

Ek judge aur ek round me naye helper ka **share** uske points bhaag us round ke jawabon ki ginti hai: jeet 1 point, tie aadha, aur `-1` kahin nahi ginta. Hum maante hain ki naye helper ka asli share $w$ hai, aur seat 1 wale ko uske upar $b$ milta hai, jo doosri seat se kat ta hai:

$$\text{share}_1 = w + b \qquad \text{share}_2 = w - b$$

**`judge_report(round1, round2)` likho.** `J` length ke **paanch arrays return karo**:

1. `new_steady`: kitne pairs naye helper ne **dono** rounds me jeete;
2. `old_steady`: kitne pairs purane ne dono rounds me jeete;
3. `same_seat`: kitne pairs me dono baar **wahi seat** jeeti;
4. fair share $w$;
5. jhukaav $b$.

Jis judge ka kisi round me ek bhi jawab nahi, use check nahi kar sakte: $w$ ke liye `-1` aur $b$ ke liye `0` do. Teen counts phir bhi gine jaate hain (aur 0 hote hain). Inputs ko mat badalna.
