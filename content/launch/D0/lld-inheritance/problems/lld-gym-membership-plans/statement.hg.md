**Ek gym ke liye `Plan` class aur uske do children `StudentPlan` aur `YearlyPlan` likho.** Children sirf daam mein `Plan` se alag hain.

`Plan(name, monthlyFee)` ke ye methods hain:

- `monthlyFee()` plan ki fee deta hai jo aakhri baar set hui thi, kisi chhoot se pehle.
- `setMonthlyFee(fee)` fee badalta hai. Uske baad har jawab nayi fee se banta hai.
- `price(months)` `monthlyFee` guna `months` deta hai.
- `describe(months)` ek text deta hai: naam, mahine aur utne mahino ka daam, beech mein ek space, jaise `gold 3 1500`.

Dono children unhi do cheezon se bante hain, naam aur mahine ki fee:

- `StudentPlan`: har mahina monthly fee ka aadha lagta hai, neeche round karke.
- `YearlyPlan`: har poore 12 mahino mein sirf 10 ka paisa lagta hai. Yaani 14 mahine 12 fees ke, aur 11 mahine 11 ke.

`describe` ko usi plan ka daam dikhana hai jisse poocha gaya, chahe wo koi bhi child ho.

Tumhari classes ke aas paas ke program ke paas `Plan` ka ek teesra child hai, `TrialPlan`. Wo sirf `price` badalta hai, aur tumhare `monthlyFee()` aur `describe` ko istemal karta hai.

Python mein methods ke naam `monthly_fee` aur `set_monthly_fee` hain.
