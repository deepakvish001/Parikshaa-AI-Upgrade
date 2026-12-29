Ek mahine se version 2 Bhubaneswar ki ek food delivery ki har complaint sort karta hai. June mein wo 91 percent sahi tha. July mein, baarish ke mahine mein, 84 hai, jabki kisi ne ek line bhi nahi badli. Malkin Sasmita poochhti hai: "Tumhara sorter kharab ho raha hai, ya log ab doosri cheezon ke baare mein likhte hain?" Dono ke liye alag kaam chahiye, isliye tumhe unhe alag karna hai.

**`why_it_fell(last, now, alarm)` likho.** `last` aur `now` do mahine batate hain. Dono complaint ke kind ko uske numbers se jodte hain:

`{"late": {"came": 1200, "checked": 50, "right": 47}}`

`came` us kind ki kitni complaints aayi. Logon ne unme se sirf `checked` check ki aur unme se `right` sahi sort hui paayi. Jo kind kisi mahine mein nahi hai, wo us mahine aayi hi nahi.

- **Mahine ka score** uski saari complaints ka wo hissa hai jo sahi hai, jab har kind utni hi baar sahi ho jitni uski check ki hui: har kind `came` se gini jaati hai, `checked` se nahi.
- **Same-mix score** wo score hai jo July ke sorter ka June ki complaints par hota: `came` `last` se lo, aur kind kitni baar sahi hai ye `now` se. Jo kind `now` mein nahi hai uske baare mein kuch naya pata nahi; use `last` se lo.

Ek dict return karo jisme `last`, `now` aur `same_mix` hon, yaani ye teen scores **percent ke sauvein hisse** mein, half up round kiye hue (84.375 percent hai `8438`), `new_kinds`, yaani `now` ke wo kinds jo `last` mein nahi hain, sorted, aur `verdict`:

1. `"sorter"` agar same-mix score `last` ke score se **kam se kam** `alarm` percentage point neeche ho, `now` ka score chahe jo ho;
2. warna `"mix"` agar `now` ka score `last` ke score se kam se kam `alarm` point neeche ho;
3. warna `"steady"`.

Verdict exact scores se banta hai, rounded se nahi.
