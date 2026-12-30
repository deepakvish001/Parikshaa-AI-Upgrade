**Ek class `Scheduler` likho jo due jobs workers ko de, chahe workers crash karein, jam jaayein ya bahut der se jawab dein.**

Program ek milk union ke liye ek `Scheduler(jobs, lease, pause, tries)` banata hai. `jobs` tuples `(name, at, every, after)` ki list hai:

- Run 1 `at` samay par due hai. `every` 0 se upar ho to har agla run apne pichhle run ke **due time** se `every` seconds baad due hai. `every` 0 ho to sirf run 1 hai; wo done hua to job phir kabhi claim nahi hota.
- `after` un jobs ke naamon ki list hai jo `jobs` me is job se pehle aate hain aur jinka `every` is job jitna hi hai. Run k tabhi shuru ho sakta hai jab unme se har ek apna run k **done** kar chuka ho.

Job ka **abhi ka run** uska pehla run hai jo done nahi hua.

`claim(now)`: ek worker kaam maangta hai. `(name, number)` lautao, ya koi job shuru na ho sake to `None`. Pehle diye gaye claim ka `number` 1 hai, phir 2, 3, ... saare jobs milakar. Job tab shuru ho sakta hai jab ye sab sach ho:

- uska abhi ka run due hai (due time zyada se zyada `now`) aur `after` use rokta nahi;
- uska koi claim **zinda** nahi hai. `t` samay par diya claim tab tak zinda hai jab tak uska jawab nahi aaya aur `now`, `t + lease` se kam hai;
- uska abhi ka run `tries` se kam baar claim hua hai. Jis claim ka jawab kisi ne nahi diya wo bhi gina jaata hai;
- `f` samay par is run ki failure batayi gayi ho, to `now` kam se kam `f + pause` hai. Jo claim sirf lease ka samay poora hone se khatam hua, uske baad pause nahi lagta.

Aise kai jobs hon to jiska due time sabse pehle ka hai wo lo; barabar walon me, list me pehla.

`finish(now, number, ok)`: is claim wala worker jawab deta hai. Sirf tumhare diye hue numbers aate hain, har ek zyada se zyada ek baar. Lautao

- `"late"` agar claim ab zinda nahi hai, chahe uske baad job kisi ne claim na kiya ho. Kuch nahi badalta.
- `"done"` agar `ok` true hai.
- `"retry"` agar `ok` false hai aur run `tries` se kam baar claim hua hai.
- `"stopped"` warna.

Kisi run ka aakhri allowed claim bhi `"done"` na ho to job hamesha usi run par ruka rehta hai.

`now` seconds me hai aur kabhi peeche nahi jaata.

**Java, C++ aur JavaScript me.**

- `jobs` Java aur C++ me `Job` ki list hai aur JavaScript me objects ka array, har ek me `name`, `at`, `every` aur `after`.
- Java aur C++: `claim` ek `Claim` lautata hai jisme `name` aur `number` hain, ya jab koi job shuru na ho sake to `null` (Java) ya `nullopt` (C++).
- JavaScript: `claim` `{ name, number }` ya `null` lautata hai.
