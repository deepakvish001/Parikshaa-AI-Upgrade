Mysuru ka ek office har subah chhe baje andaza lagata hai ki har bijli meter **us din** kitne units kharch karega. Andaza ek number par tika hai: us meter ke pichhle dinon ka average.

Har purani reading ek row hai: meter ka number, din (ek poora number) aur us din kharch hue units. Row $i$ aur `w` dinon ki window ke liye ye number hona chahiye

$$a_i = \frac{1}{|K_i|} \sum_{k \in K_i} u_k$$

Yahan $u_k$ row $k$ ke units hain, aur $K_i$ mein **usi meter** ki wo rows $k$ hain jinka din $day_i - w$ se $day_i - 1$ tak ho, dono shaamil. $|K_i|$ aisi rows ki ginti hai. Aisi koi row na ho to row $i$ ka jawab diya hua number `empty` hai.

- Rows **kisi kram mein nahi** aati, aur jawab rows ke kram mein hi rehne chahiye.
- Window **din** ginti hai, rows nahi. Jis din reading nahi hai, wo din bas gaayab hai.
- Ek meter ki ek din mein kai rows ho sakti hain. Unmein se har ek alag row gini jaati hai.

Editor mein kisi ka likha hua program hai. Wo bina error ke chalta hai, par office ki do shikayatein hain:

- purani rows par andaze lagbhag perfect the; subah chhe baje sach mein chalane par wo kharab hain;
- meters ka average din 0 par hi aa jaata hai, jo sabse pehla din hai, jab kuch pata ho hi nahi sakta.

**Galtiyan dhoondo aur `past_average(meter, day, units, w, empty)` ko theek karo.** Pehle teen barabar lambai ke 1-D arrays hain. Har row ke liye ek number wala 1-D float array return karo. Inputs ko mat badalna.
