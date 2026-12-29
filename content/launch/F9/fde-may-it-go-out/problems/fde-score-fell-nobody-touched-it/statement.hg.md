Pata karo ki complaint sorter ka score kyun gira: wo zyada galtiyan karta hai, ya complaints ka mix badal gaya?

Ek food delivery ka sorter June mein 91 percent sahi tha. Baarish wale July mein 84 hai, jabki kisi ne ek line bhi nahi badli. Dono wajah ke liye alag kaam chahiye.

**`why_it_fell(last, now, alarm)` likho.** `last` aur `now` do mahine batate hain, June aur July. Dono complaint ke kind ko uske numbers se jodte hain:

`{"late": {"came": 1200, "checked": 50, "right": 47}}`

`came` us kind ki kul complaints hain. Logon ne unmein se `checked` check ki, aur unmein se `right` sahi sort hui thi. Jo kind kisi mahine mein nahi hai, wo us mahine aayi hi nahi.

- **Mahine ka score** uski saari complaints ka wo hissa hai jo sahi hai, agar har kind utni hi baar sahi ho jitni uski check ki hui. Yaani har kind `came` se gini jaati hai, `checked` se nahi.
- **Same-mix score** July ka sorter hai June ki complaints par: `came` `last` se lo, aur kind kitni baar sahi hai ye `now` se. Jo kind `now` mein nahi hai, uske liye ye bhi `last` se lo.

**Ek dict return karo** jismein hain:

- `last`, `now`, `same_mix`: ye teen scores **percent ke sauvein hisse** mein, half up round kiye hue (84.375 percent hai `8438`);
- `new_kinds`: `now` ke wo kinds jo `last` mein nahi hain, sorted;
- `verdict`: inmein se pehla jo sahi baithe.

1. `"sorter"` agar same-mix score `last` ke score se **kam se kam** `alarm` percentage point neeche ho, `now` ka score chahe jo ho.
2. `"mix"` agar `now` ka score `last` ke score se kam se kam `alarm` point neeche ho.
3. `"steady"` warna.

Verdict ke liye exact scores lo, rounded nahi.
