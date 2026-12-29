Ek mosaic `1` tile se theek `N` tiles tak badhta hai; ek step me tiles ki ginti ek **prime** se multiply hoti hai. **Bina kabhi cracked size par aaye mosaic badhaane ke alag tareeke gino, modulo `10^9 + 7`.**

- Size matlab kisi step ke baad tiles ki ginti; shuru ka size `1` aur aakhri size `N` bhi sizes hain.
- **Cracked** sizes ki list milti hai. Mosaic ka size kabhi cracked nahi ho sakta, shuru ya ant me bhi nahi.
- Do tareeke alag hain agar multipliers ka order alag ho. To `N = 6` ke liye "pehle 2 guna, phir 3 guna" aur "pehle 3 guna, phir 2 guna" do tareeke hain.

Function `countGrowths(N, cracked)` likho (Python aur C me: `count_growths`).
