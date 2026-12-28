Nagpur ka ek bijli office apni meter rows colony ke hisaab se rakhta hai. Ek model rows ke ek hisse se seekhega, jise **train** pile kehte hain, aur baaki par parkha jaayega, jise **test** pile kehte hain. Agar list ko jaisi hai waisi kaat dein, to test pile mein sirf aakhri colonies aati hain. Isliye office pehle rows milata hai aur baad mein kaatta hai.

Milane ka tareeka list `order` mein diya hai: mili hui list ki jagah `i` par office list ki row number `order[i]` aati hai. Rows ki ginti 0 se shuru hoti hai.

Test pile ka size `percent` se banta hai:

1. `n` rows ka `percent` percent lo aur sabse paas wale poore number tak round karo. Theek aadha ho to **upar** jao, yaani 2.5 ka 3.
2. Agar 0 aaye to 1 lo. Agar `n` aaye to `n - 1` lo. Dono piles mein kam se kam ek row hoti hai.

**`split_rows(rows, order, percent)` likho.** `rows` 2-D array hai, har line mein ek meter row. Mili hui list ki **aakhri** rows test pile hain aur unse pehle ki saari rows train pile. Do 2-D arrays `train, test` return karo, dono mili hui list ke kram mein. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur dono piles print karta hai.
