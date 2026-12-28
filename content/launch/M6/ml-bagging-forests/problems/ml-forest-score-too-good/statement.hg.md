`T` trees ka ek forest khet ki yield class batata hai: 0 matlab kam, 1 matlab normal, aur aage bhi aise hi. Har tree ne rows ke apne dher se seekha hai, jo unhi `n` kheton se nikaala gaya, aur har baar number wapas daala gaya. Team ke paas test ke liye alag khet nahi hain, isliye wo inhi `n` kheton par forest ka score chahti hai, aise ki wo **un kheton ke liye bhi sahi ho jinse forest mila nahi hai**:

- Ek khet ke liye sirf wo trees vote de sakte hain jinhone **us khet se nahi seekha**. Sabse zyada vote wali class jawab hai; tie mein sabse chhoti class.
- Jis khet ke liye koi tree vote nahi de sakta, wo **chhod diya jaata hai**. Wo na sahi ginta hai na galat.
- Score un kheton mein sahi jawabon ka hissa hai jo chhode nahi gaye.

Starter ka program isi ke liye likha gaya tha. Wo bina error ke chalta hai, par kuch gadbad hai: wo 0.98 kehta hai, aur agle district ke kheton par wahi forest sirf 0.70 laata hai.

**`honest_score(draws, votes, y, classes)` mein galti dhoondho aur theek karo.** `draws` ka shape `(T, m)` hai: har tree ne kin rows se seekha. `votes` ka shape `(T, n)` hai: har tree har khet ko kaunsi class deta hai. `y` mein `n` asli classes hain, aur `classes` classes ki ginti hai. Score aur un kheton ki ginti return karo jo chhode nahi gaye. Agar saare khet chhoot jaayein to `0.0` aur `0` return karo. Inputs ko mat badalna.
