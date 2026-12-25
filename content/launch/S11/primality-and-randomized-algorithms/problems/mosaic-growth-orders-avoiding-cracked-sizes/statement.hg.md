Ek tile maker ek mosaic ko `1` tile se theek `N` tiles tak steps me badhata hai. Ek step me tiles ki ginti ek **prime** number se multiply hoti hai. Size matlab kisi step ke baad tiles ki ginti; shuru ka size `1` aur aakhri size `N` bhi sizes hain.

Uske saanche kuch sizes par toot jaate hain. Tumhe in **cracked** sizes ki list milti hai. Mosaic ka size kabhi cracked nahi ho sakta, shuru ya ant me bhi nahi.

**Mosaic badhaane ke alag tareeke `10^9 + 7` se modulo lekar gino.** Do tareeke alag hain agar multipliers ka order alag ho. To `N = 6` ke liye "pehle 2 guna, phir 3 guna" aur "pehle 3 guna, phir 2 guna" do tareeke hain.

Function `countGrowths(N, cracked)` likho (Python aur C me: `count_growths`).
