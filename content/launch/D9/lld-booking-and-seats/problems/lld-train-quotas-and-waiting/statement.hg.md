**`Train` class likho**, jo seats quota se bechti hai, har quota ki waiting list rakhti hai, aur har khaali hui seat usko deti hai jiski baari hai.

Do interfaces diye hue hain, unki classes program ke paas hain:

- `QuotaRule.allows(age, woman)`: kya ye insaan is quota mein book kar sakta hai?
- `Notice.movedUp(ticket, seat)`: har waiting ticket ke liye ek baar call karo, jab use seat mile. Jis ticket ke paas shuru se seat hai uske liye call mat karo.

Class:

- `Train(notice)`: bina seats ki train.
- `addQuota(name, seats, longest, rule)`: quota ko train ke agle `seats` seat number milte hain, jo 1 se gine jaate hain. `longest` matlab isme kitne tickets wait kar sakte hain. Naam pehle se ho ya chart ban chuka ho to false deta hai, aur kuch nahi badalta.
- `book(quota, age, woman)`: ticket ka number deta hai: 1, 2, 3, … Ticket ko quota ki sabse chhoti khaali seat milti hai, ya sab bhari ho to uski waiting list mein aakhri jagah. Quota anjaan ho, uska rule mana kare, waiting list bhari ho, ya chart ban chuka ho to `0` deta hai, aur number kharch nahi hota.
- `cancel(ticket)`: anjaan ya cancel hue ticket ke liye false deta hai. Khaali hui seat turant usi quota mein wait kar rahe pehle ticket ko jaati hai. Waiting ticket cancel ho to uske peeche wale ek jagah aage aate hain.
- `makeChart()`: doosri baar false deta hai. **Ab quota khatam.** Saari waiting lists ek ho jaati hain, ticket number ke kram mein, aur saari khaali seats use milti hain, sabse chhoti seat pehle ticket ko. Ab se har khaali hui seat isi ek list ke pehle ko jaati hai. Kisi ka rule dobara nahi poochha jaata.
- `status(ticket)`: `seat 4`, ya `waiting 2` (apni list mein abhi ki jagah, pehli 1 hai), ya `cancelled`, ya `unknown`.
- `seats()`: nayi list jisme seat 1, 2, 3, … ka ticket hai, khaali seat ke liye `0`. Program is list ko badalta hai; train par asar nahi padna chahiye.

Python mein methods ke naam `moved_up`, `add_quota` aur `make_chart` hain.
