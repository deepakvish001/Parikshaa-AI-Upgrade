Ek pathology lab ke paas ek patient ka jo kuch hai sab jama karo, aur kisi aur ka kuch bhi nahi.

Ravi ne apna saara data maanga hai, aur ye uska haq hai. Par lab ne use kabhi do cards de diye the, uski patni wahi phone use karti hai, aur family ek hi bill se paise deti hai.

**`export_for(card, stores, staff_only)` likho.** `stores` mein chaar lists hain:

- `patients`: `id` (yaani card), `name`, `phone` (ya `None`), aur `merged_into`: us card ki `id` jismein ye merge hua, ya `None`. Wo card kisi teesre mein merge ho sakta hai.
- `reports`: har ek mein `patient`, ek card.
- `bills`: har ek mein `lines`, har line mein `patient` aur `paise`, aur `total`, lines ka jod.
- `messages`: SMS, har ek mein wo `phone` jis par gaya aur `about`, ek card ya `None`.

`card` uska **koi bhi** card ho sakta hai. Uske cards wo saare hain jo `merged_into` par chalte hue ek hi aakhri card par pahunchte hain.

**Paanch lists wala dict return karo**, har list apne store ke kram mein:

- `patients`, `reports`: jo uske cards ke hain.
- `bills`: jinmein uske cards ki koi line hai. Doosron ki lines hata do, aur `total` ko bachi lines ka jod banao.
- `messages`: jinka `about` uska koi card hai. Aur `about` `None` wale wo bhi jo uske kisi card ke aise phone par gaye jo **kisi doosre insaan ke card mein nahi hai**.
- `by_hand`: `about` `None` wale un messages ki `id`s jo aise phone par gaye jo wo kisi doosre insaan ke saath share karta hai. Ye `messages` mein nahi jaate.

`staff_only` field ke naamon ka set hai, staff ke notes. Jo kuch return karo usmein se inhe hata do, bill ki lines se bhi. Baaki fields waise hi rehte hain.
