Template jawab tabhi dhoondhta hai jab jawab `[lo, hi]` ke andar ho. Dono ends soch kar chuno, aur har ek ke liye reason ki 1 line likho.

- **`lo`** aisi value hai jo pakka zyada badi nahi: sabse chhoti value jo jawab ho sakta hai. Scooter ke liye wo **sabse lamba gap** hai: isse kam me 1 leg namumkin hai. Tanks ke liye 0 hai. Sabse badi length wale sawaal ke liye aksar 1 hai, ya 0 agar "kuch nahi chalta" allowed ho.
- **`hi`** aisi value hai jo pakka chalti hai: scooter ke liye **poori road**, jise 0 stops chahiye; tanks ke liye pehle ghar se aakhri ghar tak ki doori; time wale sawaal ke liye wo time jab sabse dheema tareeka bhi poora ho jaaye.
- **Default** first true ke liye `hi + 1` aur last true ke liye `lo - 1` hai. Agar problem kehta hai "namumkin ho to -1 print karo", to pehle `ok(hi)` check karo ya loop ke baad default test karo.

Bahut chhoti range bina warning ke galat jawab deti hai. Bahut badi range sirf kuch probes leti hai: 10^9 se 10^18 jaane par lagbhag 30 judte hain. To shak ho to dil khol kar range do, par **pakka karo ki check badi values jhel le**.

**Overflow.** Zyaadatar answer searches yahin toot-te hain.

- **Check me jod aur ginti.** 10^9 ki 10^5 values ka jod 10^14 hai. C++ me jod aur `x` ke liye `long long` use karo; Java me `long`. `int` 2147483647 par ruk jaata hai.
- **Products.** "kya x^k ≤ N?" ya "kya mid × count ≤ T?" me 10^18 ke paas ke 2 numbers ka product 64-bit integer ko bhi overflow kar deta hai. Multiply karne se pehle test karo: `r > N / x` ka matlab hai `r * x > N`.
- **Jod par cap lagao.** Jaise hi total limit paar kare, jodna band karo aur turant "nahi" lautao. Tab chalta total limit se zyada aage kabhi nahi badhta.
- **`mid`.** `mid = lo + (hi - lo) / 2` likho. `hi` 2 · 10^18 ke paas ho to `lo + hi` 4 · 10^18 tak ja sakta hai, jo abhi bhi `long long` ke andar hai, par `hi` 9.2 · 10^18 ke paas ho to nahi rahega. Aur `ans = hi + 1` ya `mid + 1` bhi fit hone chahiye: `hi` ko type ki sabse badi value se neeche rakho.

Hal kiya udaharan 2 10^18 tak ke N ke liye x^k ≤ N wala sabse bada x dhoondhta hai. Wo x ko `[0, N]` me search karta hai, jo safe hai: x = 0 hamesha chalta hai, aur N ≥ 1 par x = N + 1 kabhi nahi. Check upar wale cap ke saath multiply karta hai, to `powCapped` kabhi overflow nahi hota. N = 10^18 aur k = 2 ka jawab 10^9 hai, 60 probes me mila; 2 · 10^9 jaisa tight `hi` lagbhag 31 leta.
