Forest ka **out-of-bag** score theek karo, jo un kheton ke liye imaandaar hona chahiye jinhe forest ne nahi dekha. Forest yield class guess karta hai: 0 low, 1 normal, aur aage.

`T` trees mein se har ek apne dher se seekha, jo unhi `n` rows se replacement ke saath nikla.

- Ek row ke liye sirf wo trees vote karein jinhone **us row se nahi seekha**. Sabse zyada votes wali class jeetti hai; tie mein sabse chhoti class.
- Jis row par koi tree vote na kar sake wo **skip**: na sahi, na galat.
- Score skip na hui rows mein sahi jawabon ka hissa hai.

Program bina error ke chalta hai, par 0.98 bolta hai, jabki agle district ke kheton par wahi forest sirf 0.70 laata hai.

**`honest_score(draws, votes, y, classes)` mein galti dhoondho aur theek karo.** `draws` ka shape `(T, m)`: har tree ne jin rows se seekha. `votes` ka shape `(T, n)`: har tree har row ko kaunsi class deta hai. `y` mein `n` asli classes, `classes` unki ginti. **Score aur skip na hui rows ki ginti return karo.** Sab skip ho jaayein to `0.0` aur `0`. Inputs mat badalna.
