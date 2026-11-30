Sports day par Bhatia sir tug-of-war karwate hain. `n` students aaye hain, aur `n` even hai. Student `i` (0 se ginti) ki strength rating `r[i]` hai.

Wo students ko **theek `n / 2` students ki do teams** me baant-te hain. Team ki strength uski ratings ka sum hai. Fair match ke liye dono strengths jitna ho sake utni kareeb honi chahiye.

**Sabse chhota mumkin farak `|strength of team A - strength of team B|` print karo, aur un splits ki ginti jo us tak pahunchte hain.**

Teams ke koi naam nahi: same students ko doosri taraf rakhne se **wahi split** banta hai, isliye wo ek baar gina jaata hai. Do splits tab alag hain jab koi do students ek split me saath hon aur doosre me alag, chahe ratings same hon. Har split ek baar ginne ke liye, pehle student, `r[0]`, ko hamesha team A me rakho.

Ek function `splitTeams(r)` likho (Python aur C me: `split_teams`) jo dono numbers lautaye. Students ko ek-ek karke pick/not-pick recursion se rakho: student `i` team A ya team B me jaata hai. Har team ka size rakho, aur **prune** karo: jaise hi kisi team me `n / 2` students ho jaayein, bache hue har student ko doosri team me jaana hi hai, to chunne ko kuch nahi bachta.
