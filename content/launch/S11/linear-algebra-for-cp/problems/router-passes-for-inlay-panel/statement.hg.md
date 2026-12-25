Ek joiner ko `n` rows aur `m` columns ke chhote squares wala panel chahiye. Har square shuru me **halka** (light) hai, aur target batata hai ki kaunse squares aakhir me **gehre** (dark) hone chahiye.

Uske router ka ek **pass** aisa hai: wo rows ka koi set aur columns ka koi set chunta hai, aur router har us square ko **flip** karta hai (light se dark, dark se light) jiski row aur column dono set me hain.

**Target ko sabse kam passes me banao, aur passes dikhao.** Koi bhi order aur koi bhi sabse chhota jawab chalega.

Function `routerPasses(panel)` likho (Python aur C me: `router_passes`). Ye passes ki list lautata hai, har pass do strings ki jodi hai: chuni rows (lambai `n`) aur chune columns (lambai `m`), chune hue par `1`.
