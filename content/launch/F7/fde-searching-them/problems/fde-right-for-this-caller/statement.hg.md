Helpline ki search sahi vishay ke texts dhoondh leti hai, phir bhi operators shikayat karte hain: "Isne pichhle saal ki pension ki rakam padhi." "Wo niyam sirf doosre district ka hai." "Main caller se Hindi mein baat karti hoon aur English copy mili, jabki Hindi wali maujood hai." Aur kabhi: "Kuch nahi mila", jabki achha circular 12vi jagah par tha.

Har **row** ek sarkari **order** ka ek text hai. Ek order ki kai rows ho sakti hain, ek language mein zyada se zyada ek. Row mein hain:

- `id`, `order`, `scheme`, `lang`, aur `score`, search ke points (bada behtar);
- `districts`: ek list; **khaali** list matlab poora state;
- `start` aur `end`: pehla aur **aakhri** din jab wo lagu hai. `end` ka `null` (`None`) matlab ab bhi lagu hai.

**`for_caller(rows, caller, k)` likho.** `caller` mein `scheme`, `district`, `day` aur `lang` hain. Row **allowed** hai jab ye sab sach ho:

- uski scheme caller wali ho, ya caller ka `scheme` `null` ho (abhi bataya nahi);
- uska `districts` khaali ho ya usme caller ka district ho. Agar caller ka `district` `null` hai, to sirf poore state wali rows allowed hain, kyunki galat local niyam nuksaan karta hai;
- caller ka `day` `start` se `end` ke beech ho, dono shaamil.

Jis order ki koi allowed row hai, wo **ek baar** dikhta hai. Uski caller ki language wali allowed row dikhao; wo na ho to `en` wali; wo bhi na ho to jiska language code alphabet mein pehle aaye. Order ki jagah uski **allowed rows ke sabse achhe score** se tay hoti hai, dikhne wali row koi bhi ho; score barabar ho to chhota `order` pehle. Pehle `k` orders ki `id` return karo.

Din `2026-07-10` ki tarah likhe hain. Function ke aas paas ka program cases padhta hai aur tumhari list print karta hai.
