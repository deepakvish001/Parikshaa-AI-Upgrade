Ravi ek pathology lab ko likhta hai: "Mere baare mein jo kuch hai sab bhej dijiye." Ye uska haq hai. Par lab ne use kabhi do cards de diye the, uski patni wahi phone use karti hai, aur family ek hi bill se paise deti hai. Use apna sab kuch milna chahiye, aur kisi aur ka kuch bhi nahi.

**`export_for(card, stores, staff_only)` likho.** `stores` mein chaar lists hain:

- `patients`: `id` (yaani card), `name`, `phone` (ya `None`), aur `merged_into`. Jab lab ko pata chala ki do cards ek hi insaan ke hain, to purane card ke `merged_into` mein doosre ki `id` likh di gayi; warna wo `None` hai. Doosra card khud kisi teesre mein merge ho sakta hai.
- `reports`: har ek mein `patient` hai, ek card.
- `bills`: har ek mein `lines` hain, aur har line mein `patient` aur `paise`; bill ka `total` uski lines ka jod hai.
- `messages`: SMS. Har ek mein wo `phone` hai jis par gaya, aur `about`, ek card ya `None`.

Ravi apne **kisi bhi** card se likh sakta hai. Uske cards wo saare hain jo `merged_into` par chalte hue ek hi aakhri card par pahunchte hain.

Paanch lists wala dict return karo, har list apne store ke kram mein:

- `patients` aur `reports`: jo uske cards ke hain.
- `bills`: wo bills jinmein uske cards ki kam se kam ek line hai. Doosre logon ki lines hata do, aur `total` ko bachi hui lines ka jod banao.
- `messages`: jinka `about` uska koi card hai. Jab `about` `None` ho, to phone dekho. Agar wo uske kisi card ka phone hai aur **kisi doosre insaan ke card mein wo phone nahi hai**, to message bhi uska hai.
- `by_hand`: `about` `None` wale un messages ki `id`s jo aise phone par gaye jo wo kisi doosre insaan ke saath share karta hai. Inhe kisi ko padhna hoga; ye `messages` mein nahi jaate.

`staff_only` un field ke naamon ka set hai jo staff ke liye notes hain. Jo kuch return karo usmein se ye fields hata do, bill ki lines mein se bhi. Baaki saare fields waise hi rehte hain.
