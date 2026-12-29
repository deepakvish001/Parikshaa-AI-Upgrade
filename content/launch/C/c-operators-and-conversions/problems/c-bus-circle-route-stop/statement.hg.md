`k` stops wale gol route ki bus ke **teen functions likho**, stops `0` se `k - 1` tak hain. Move `s` use `s` stops aage le jaata hai, aur `s` negative ho to `-s` stops peeche. Aakhri stop ke baad phir stop `0` aata hai.

- `full_rounds(s, k)` `s / k` return karta hai, jaisa C nikalta hai (fraction hata diya jaata hai, zero ki taraf).
- `left_steps(s, k)` `s % k` return karta hai, jaisa C nikalta hai.
- `stop_after(now, s, k)` wo stop return karta hai, `0` se `k - 1` tak, jahan stop `now` wali bus move `s` ke baad hoti hai.

Bus stop `0` se shuru hoti hai aur use `q` moves milte hain. Aas paas ka program moves padhta hai aur results print karta hai.
