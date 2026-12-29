Search results mein se wo texts return karo jo is caller par, is din lagu hain, sabse sahi language mein.

Helpline ki search sahi vishay dhoondh leti hai, par pichhle saal ki rakam, doosre district ka niyam, ya English copy jabki Hindi wali maujood hai.

Har **row** ek sarkari **order** ka ek text hai. Ek order ki kai rows ho sakti hain, ek language mein zyada se zyada ek. Row mein hain:

- `id`, `order`, `scheme`, `lang`, aur `score`, search ke points (bada behtar);
- `districts`: ek list; **khaali** list matlab poora state;
- `start` aur `end`: pehla aur **aakhri** din jab wo lagu hai. `end` ka `null` (`None`) matlab ab bhi lagu hai.

**`for_caller(rows, caller, k)` likho.** `caller` mein `scheme`, `district`, `day` aur `lang` hain. Din `2026-07-10` ki tarah likhe hain. Row **allowed** hai jab ye sab sach ho:

1. Uski scheme caller wali ho, ya caller ka `scheme` `null` ho (abhi bataya nahi).
2. Uska `districts` khaali ho ya usme caller ka district ho. Agar caller ka `district` `null` hai, to sirf poore state wali rows allowed hain.
3. Caller ka `day` `start` se `end` ke beech ho, dono shaamil.

Jis order ki koi allowed row hai, wo **ek baar** dikhta hai:

- **Kaunsi row:** caller ki language wali allowed row; wo na ho to `en` wali; wo bhi na ho to jiska language code alphabet mein pehle aaye.
- **Kaunsi jagah:** uski **allowed rows ke sabse achhe score** se, dikhne wali row koi bhi ho; score barabar ho to chhota `order` pehle.

**Pehle `k` orders ki dikhne wali rows ki `id` return karo.**
