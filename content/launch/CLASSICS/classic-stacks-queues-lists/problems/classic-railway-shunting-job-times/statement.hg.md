**Har tarah ke job ke liye batao ki engine ne khud us par kitne minute lagaye**, beech me aaye jobs ke minute gine bina.

Jobs ke number `0` se `n - 1` hain. Ek job chalte hue doosra (usi tarah ka bhi) shuru ho sakta hai; pehla naye ke khatam hone tak rukta hai, phir aage badhta hai. Log me `m` lines hain: `id start t` matlab job `id` minute `t` ke **shuru** me chalu hua, aur `id end t` matlab minute `t` ke **ant** me khatam. To jo job minute `5` par shuru aur khatam ho, usne 1 minute liya. Jin minutes me koi job nahi, wo kisi ke nahi.

Function `selfTimes(n, ids, kinds, times)` likho (Python aur C me: `self_times`), jahan `kinds[i]` batata hai ki line `i` start hai ya nahi.
