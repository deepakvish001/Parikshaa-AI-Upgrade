Har alarm reading, ghanti ho ya khamoshi, ke baad lift cable ghisi hone ka chance update karo.

**`fault_chances(start, hit, false, which, rang)` likho.** `start` ke alawa sab 1-D arrays. Kisi reading se pehle cable ghisi hone ka chance `start` hai. Alarm `j` (0 se) ke liye:

- `hit[j]`: **ghisi** ho to ek reading mein bajne ka chance;
- `false[j]`: **theek** ho to ek reading mein bajne ka chance.

Reading `i` alarm `which[i]` ki hai, aur `rang[i]` ghanti par 1, khamoshi par 0. Ek alarm kai baar padha ja sakta hai. Cable nahi badalti, aur uski haalat pata ho to readings independent hain.

**Har reading ka ek number wali 1-D array return karo:** **is reading tak ki saari readings** dekhte hue cable ghisi hone ka chance.

Hazaaron readings ho sakti hain, aur ghantiyon ki lambi line ke baad khamoshiyon ki lambi line aa sakti hai. Inputs ko mat badalna.
