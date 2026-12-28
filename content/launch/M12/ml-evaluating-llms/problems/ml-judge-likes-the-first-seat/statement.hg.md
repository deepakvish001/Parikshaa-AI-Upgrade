Ek cab app ke paas ek **naya** chat helper hai aur ek **purana**. `n` sawaalon mein se har ek par judge dono replies saath saath dekhta hai aur batata hai ki kis seat wala behtar hai. Kuch judges ek seat ki taraf jhukte hain, chahe wahan koi bhi baitha ho. Isliye har jodi do baar dikhayi jaati hai:

- **round 1** mein naya helper seat 1 par aur purana seat 2 par baithta hai;
- **round 2** mein dono seat badal lete hain: purana seat 1 par baithta hai.

Kul `J` judges hain. `round1` aur `round2` ka shape `(J, n)` hai. Har faisla `1` ya `2` hai (jo seat jeeti), tie ke liye `0`, ya `-1` jab judge ne jawab nahi diya.

Ek judge aur ek round ke liye naye helper ka **share** uske points bhaag us round ke jawabon ki ginti hai: jeet par 1 point, tie par aadha point, aur `-1` kahin nahi gina jaata. Hum maante hain ki judge ka jhukaav aise kaam karta hai: naye helper ka asli share $w$ hai, aur jo seat 1 par baithe use uske upar $b$ milta hai, jo doosri seat se katta hai. Yaani

$$\text{share}_1 = w + b \qquad \text{share}_2 = w - b$$

**`judge_report(round1, round2)` likho.** Length `J` ke paanch arrays return karo:

1. `new_steady`: un jodiyon ki ginti jo naya helper **dono** rounds mein jeeta;
2. `old_steady`: un jodiyon ki ginti jo purana helper dono rounds mein jeeta;
3. `same_seat`: un jodiyon ki ginti jahan dono baar ek hi **seat** jeeti;
4. sahi share $w$;
5. jhukaav $b$.

Jis judge ne kisi ek round mein koi bhi jawab nahi diya, use jaancha nahi ja sakta: $w$ ke liye `-1` aur $b$ ke liye `0` do. Teeno gintiyan phir bhi gini jaati hain (aur 0 hoti hain). Inputs ko mat badalna.
