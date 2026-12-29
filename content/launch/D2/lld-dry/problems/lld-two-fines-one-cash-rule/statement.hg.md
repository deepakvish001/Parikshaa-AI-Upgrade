**`LibraryDesk` aur `MessDesk` ko phir se likho aur `RoundUp` likho**, taaki har desk apna fine badal sake, aur dono desk ek hi cash rule par chalen.

Aaj dono fine ka hisaab ek hai: 3 din free, phir har agle din ke 2 rupaye. Isliye kisi ne dono ke liye ek class, `LateFee`, bana di. Cash ki rounding, upar 5 ke multiple tak, har desk mein alag type ki gayi. Ab library aur mess dono apne apne badlav chahte hain, aur warden rounding ko dono ke liye ek saath badalna chahta hai.

`CashRule` interface diya hua hai. `payable(amount)` batata hai ki `amount` ke fine par kitne rupaye maange jaate hain.

- `RoundUp(step)` ek `CashRule` hai. Wo `step` ka sabse chhota multiple deta hai jo `amount` se kam na ho. `setStep(step)` ab se step badal deta hai.
- `LibraryDesk(cash)`:
  - `fine(days)`: pehle 3 din free hain, har agle din ka rate lagta hai, jo 2 se shuru hota hai. **14 din se zyada late book par 50 aur lagte hain**, ek baar.
  - `setRate(rate)` library ka rate badalta hai aur mess mein kuch nahi.
- `MessDesk(cash)`:
  - `fine(days)`: free din ka kuch nahi lagta, har agle din ke 2 rupaye lagte hain. Free din 3 se shuru hote hain. **Fine 60 se zyada kabhi nahi hota**, cash rule se poochhne se pehle.
  - `setFreeDays(days)` mess ke free din badalta hai aur library mein kuch nahi.

`days` matlab koi kitne din late hai, aur wo `0` bhi ho sakta hai. `fine` ka har call cash rule se theek ek baar poochta hai, apne aakhri kadam mein, fine `0` ho tab bhi, aur uska jawab return karta hai.

Tumhari classes ke aas paas ka program ek hostel ke dono desk ko apna ek cash rule deta hai, `Counter`. Wo sawaal ko tumhare `RoundUp` tak pahunchata hai aur use ginta hai. Program ek saath kai hostel rakhta hai, aur ek doosre ko kabhi nahi badalta.

Python mein methods ke naam `set_step`, `set_rate` aur `set_free_days` hain.
