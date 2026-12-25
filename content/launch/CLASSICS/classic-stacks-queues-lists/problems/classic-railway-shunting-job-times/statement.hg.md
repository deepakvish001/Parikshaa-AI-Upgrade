Ek railway yard me ek shunting engine hai aur `n` tarah ke kaam, jinke number `0` se `n - 1` hain. Koi job beech me roka ja sakta hai: jab wo chal raha ho tab doosra job (usi tarah ka bhi) shuru ho sakta hai. Pehla job naye ke khatam hone tak rukta hai, phir aage badhta hai.

Log me `m` lines hain. `id start t` ka matlab hai job `id` minute `t` ke **shuru** me chalu hua. `id end t` ka matlab hai wo minute `t` ke **ant** me khatam hua. To jo job minute `5` par shuru aur khatam ho, usne 1 minute liya.

**Har tarah ke job ke liye batao ki engine ne khud us par kitne minute lagaye**, beech me aaye jobs ke minute gine bina. Jin minutes me koi job nahi chal raha, wo kisi ke nahi.

Function `selfTimes(n, ids, kinds, times)` likho (Python aur C me: `self_times`), jahan `kinds[i]` batata hai ki line `i` start hai ya nahi.
