Ek college library ka question helper jawab line dar line likhta hai aur har line ke peeche note numbers lagata hai. Librarian jaanna chahti hai ki kya wo notes sach mein us line ko sambhalte hain.

Bhasha ke har word ka ek **weight** hai, ek whole number; "the" jaise aam words ka weight 0 hai. Line ka weight uske **alag alag** words ka sum hai: do baar aaya word ek hi baar ginta hai. Notes ka ek set line ke word ko **cover** karta hai agar set ke kam se kam ek note mein wo word hai. Set line ko **back** karta hai agar covered words mein line ke weight ka kam se kam `need` percent ho:

$$100 \cdot \text{covered weight} \ge \text{need} \cdot \text{line weight}$$

Weight 0 wali line ko har set back karta hai, khaali set bhi.

Har line ke liye do cheezein nikaalo.

- **Kya uske cited notes milkar use back karte hain?** Jawab 1 ya 0 hai.
- **Notes ka sabse chhota set jo use back karta hai**, **saare** `m` notes mein se chuna hua. Agar us size ke kai sets hon to wo lo jiski ids ki badhti list pehle aati hai: jahan do lists pehli baar alag hon, wahan chhoti id jeetti hai. Agar saare notes milkar bhi line ko back na karein, to aisa koi set nahi hai.

Phir poore jawab ke citations ko parkho.

- **Recall** un lines ki ginti hai jinhe unke cited notes back karte hain, lines ki kul ginti se bhaag karke.
- **Precision** **useful** citations ki ginti hai, saare citations ki ginti se bhaag karke, ya 0 agar koi citation nahi hai. Kisi note ka citation useful hai agar uski line ko uske cited notes back karte hain, aur ya to ye note akela line ko back karta hai, ya iske bina baaki cited notes nahi karte.

**`check_answer(weights, notes, lines, cites, need)` likho.** `weights` ka shape `(v,)` hai. `notes` ek boolean array hai, shape `(m, v)`: kya note `i` mein word `w` hai? `lines` integer arrays ki list hai jisme har line ki word ids hain, aur `cites` integer arrays ki list jisme har line ke peeche cited alag alag note ids hain, shayad khaali. Teen cheezein return karo: ek list jisme har line ka ek pair `(backed, ids)` ho, jahan `ids` badhti list hai ya `None` agar koi set nahi; precision; recall. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
