Order tabhi karo jab kharidar ka yes abhi bhi chalta ho aur rate us rate se upar na ho jo usne dekha.

Harish ne shaam ko yes kaha. Uska message purchase agent tak aadhi raat ke baad pahuncha, aur agent ne mehnge rate par order kar diya.

**`buy(desk, tries)` likho.** Desk ki ghadi seconds mein chalti hai:

- `desk.now()` time deta hai.
- `desk.rate()` mill se uska rate poochhta hai, paise mein. Isme time lagta hai.
- `desk.ask(rate)` Harish ko rate dikhata hai aur uske message ka intezaar karta hai, jisme bahut time lag sakta hai. Ye `{"yes": True or False, "at": ..., "good_for": ...}` lautata hai. Usne time `at` par dabaya. Yes wahan se `good_for` second chalta hai; `at + good_for` wo aakhri second hai jab tak yes chalta hai.
- `desk.place(rate)` order bhejta hai.

Ye karo:

1. Mill se rate poochho, phir us rate ke saath Harish se poochho.
2. No ke baad **`"refused"` return karo**.
3. Yes ke baad mill se rate **ek baar aur** poochho. Agar naya rate us rate se upar nahi hai jo Harish ne dekha **aur** uska yes abhi bhi chalta hai, to naye rate par order karo aur **`"placed"` return karo**.
4. Warna Harish se dobara poochho, us rate ke saath jo abhi mila, aur step 2 se aage badho.

Usse kul zyada se zyada `tries` baar poochho. Aakhri yes se bhi kaam na bane to **`"gave up"` return karo**. Mill se sirf wahin poochho jahan steps kehte hain.
