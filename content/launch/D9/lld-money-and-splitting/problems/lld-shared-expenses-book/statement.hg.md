**`EqualSplit`, `ExactSplit`, `PercentSplit` aur `ExpenseBook` classes likho**, jo ek flat ke saajhe kharche rakhti hain.

`Split` interface diya hua hai: `shares(total, count)` `count` poore number return karta hai, logon ke kram mein har ek ka hissa, ya khaali list jab wo baant nahi sakta.

- `EqualSplit()`: har koi `total / count` deta hai, neeche round karke. Bache hue rupaye pehle logon ko jaate hain, ek ek.
- `ExactSplit(amounts)`: diye hue amounts. Khaali list jab wo `count` na hon ya unka jod `total` na ho.
- `PercentSplit(percents)`: `total` ka `percent` %, neeche round karke; bache hue rupaye pehle logon ko jaate hain, ek ek. Khaali list jab wo `count` na hon ya unka jod 100 na ho.
- `ExpenseBook()` khaali shuru hoti hai:
  - `addMember(name)` true return karta hai, ya false jab naam pehle se ho.
  - `addExpense(payer, amount, names, split)`: `payer` ne `names` wale logon ke liye `amount` diya; payer khud unme ho bhi sakta hai aur nahi bhi. Likha gaya to true.
  - `balance(name)`: is insaan ne jitna diya, minus jitne hisse iske hain, saare kharchon par. Ye negative ho sakta hai. Anjaan naam par `0`.
  - `owes(from, to)`: `to` ne jo diya usme `from` ke hisse, minus `from` ne jo diya usme `to` ke hisse; ye negative ho, naam anjaan ho ya dono ek hi insaan hon to `0`. Baaki logon ka yahan koi matlab nahi.

`addExpense` false return karta hai **aur kuch nahi badalta** jab payer ya `names` ka koi bhi member na ho, ya jab split ke jawab mein har insaan ke liye ek number na ho ya uska jod `amount` na ho.

Ek split kai kharchon mein kaam aa sakta hai. Program ke paas apna ek split hai, `FixedSplit`: har koi ek hi tay rakam deta hai, chahe usse `total` bane ya na bane. Program apni lists baar baar istemal bhi karta hai: call ke baad wo tumhe di hui list khaali karke phir se bharta hai.

Python mein: `add_member`, `add_expense`.
