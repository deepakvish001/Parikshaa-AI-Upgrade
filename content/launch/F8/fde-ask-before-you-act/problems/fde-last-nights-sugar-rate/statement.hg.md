Raat 9 baje Harish ne ₹41.80 kilo par 200 bags cheeni ke liye yes kaha. Uska message purchase agent tak aadhi raat ke baad pahuncha, aur agent ne turant order kar diya, us waqt ke rate par: ₹43.10. Harish kehta hai: "Maine 41.80 par haan ki thi, aur us shaam ke liye ki thi."

Yes ek time tak chalta hai, jo **us pal se ginte hain jab usne button dabaya**, aur us rate tak jo usne dekha tha.

**`buy(desk, tries)` likho.** Tumhare paas ek desk hai jiski ghadi seconds mein chalti hai:

- `desk.now()` time deta hai.
- `desk.rate()` mill se uska rate poochhta hai, paise mein. Isme time lagta hai.
- `desk.ask(rate)` Harish ko rate dikhata hai aur uske message ka intezaar karta hai. Isme bahut time lag sakta hai. Ye `{"yes": True or False, "at": ..., "good_for": ...}` lautata hai: usne time `at` par dabaya, aur yes wahan se `good_for` second chalta hai. `at + good_for` wo aakhri second hai jab tak yes chalta hai.
- `desk.place(rate)` order bhejta hai.

Ye karo:

1. Mill se rate poochho, phir us rate ke saath Harish se poochho.
2. No ke baad `"refused"` return karo.
3. Yes ke baad mill se rate **ek baar aur** poochho. Naye rate par order karo agar wo us rate se upar nahi hai jo Harish ne dekha **aur** uska yes abhi bhi chalta hai. `"placed"` return karo.
4. Warna Harish se dobara poochho, us rate ke saath jo abhi mila, aur step 2 se aage badho.

Usse kul zyada se zyada `tries` baar poochho. Aakhri yes se bhi kaam na bane to `"gave up"` return karo. Mill se sirf wahin poochho jahan steps kehte hain, kyunki har sawaal mein time lagta hai.
