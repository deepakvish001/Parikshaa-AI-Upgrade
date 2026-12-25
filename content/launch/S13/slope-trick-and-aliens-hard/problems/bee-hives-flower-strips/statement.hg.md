Muzaffarpur ke paas ek honey farm me `n` hives ek line me rakhe hain. Hive `i` me abhi `now[i]` frames madhumakkhiyan hain. Hive `i` aur hive `i + 1` ke beech phoolon ki ek patti hai, aur dono hives ki madhumakkhiyan us par jaati hain.

Patti ko kaafi madhumakkhiyan chahiye, par bahut zyada nahi. Agar hive `i` me `x` frames aur hive `i + 1` me `y` frames hain, to `low[i] ≤ x + y ≤ high[i]` sach hona chahiye. Ye saari `n - 1` pattiyon ke liye sach hona chahiye.

Kisan kisi bhi hive me ek frame daal sakta hai ya usme se ek frame nikaal sakta hai. Aise har badlaav ka kharcha 1 rupaya hai. Naye frames store se aate hain aur nikaale hue frames store me jaate hain, isliye frames ki kul ginti badal sakti hai. Ek hive me `0` ya usse zyada kitne bhi frames ho sakte hain, par negative kabhi nahi.

**Sabse kam rupaye batao jinke baad saari pattiyan theek ho jaayen.** Agar koi tareeka nahi hai, to jawab `-1` hai.

Function `frameMoves(n, now, low, high)` likho (Python aur C me: `frame_moves`) jo ye number lautaye.
