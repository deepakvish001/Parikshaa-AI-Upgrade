Ek harmonium teacher har dhun ko numbers ki list mein likhti hai, har note ke liye ek number: wo note aam taur se kitna zyada (ya kam) bajta hai. Wahi dhun zor se bajao to har number bada ho jaata hai, par dhun wahi rehti hai. Isliye wo do lists ki **disha** ki tulna karti hai, unki lambai ki nahi.

Dot product $a \cdot b$ matlab har jagah $i$ ke $a_i b_i$ ka sum. Lambai $\|a\|$ matlab $a \cdot a$ ka square root. Dono lists ke beech ke angle $\theta$ (theta) ka cosine $c$ ye hai:

$$c = \frac{a \cdot b}{\|a\| \cdot \|b\|}$$

Ek hi disha ho to ye 1 hai, right angle par 0 aur ulti disha par -1.

**`tune_angle(a, b)` likho.** Dono barabar lambai ke 1-D float arrays hain. Cosine aur angle **degrees** mein return karo, 0 se 180 tak. Agar ek list (ya dono) mein sirf zero hain, to uski koi disha nahi hai: cosine `0` aur angle `90` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Agar tumne koi input badla, to wo `the inputs were changed` line bhi print karta hai, aur jawab galat hai.
