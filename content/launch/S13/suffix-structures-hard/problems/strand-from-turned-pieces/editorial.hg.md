## Samasya

**`t` ke wo hisse gino jinke liye pieces ki sabse chhoti ginti theek `k` hai.**

```text
Input    Output
3 6 2    5
abc
cbacab
```

`abc` ke seedhe ya ghumaaye pieces se `cbac`, `bac`, `ac`, `ca` aur `cab` ko do pieces chahiye. Kul 5.

## Samasya samjho

- Hissa ek pair `(l, r)` hai, to alag jagah ke same hisse alag gine jaate hain.
- Ek hisse me seedhe aur ghumaaye pieces dono ho sakte hain.
- Jo bead `s` me nahi hai wo kabhi nahi dhaka ja sakta.

> **Note:** Ginti `m * (m + 1) / 2` tak ja sakti hai, to use 64 bits chahiye.

## Hal tak pahuncho

### Example 1: seedhe piece ke baad ghumaaya hua piece

Maan lo `s` hai `abcd` aur `t` hai `abcddcba`. Position 0 se ek piece `abcd` ke saath 4 tak pahunchta hai. 4 se ghumaaya piece `dcba` ke saath 8 tak. To position 0 se cost 1 wale hisse 1 se 4 par khatam hote hain, aur cost 2 wale 5 se 8 par.

**Kyun ye example?** Sirf seedhe pieces se poori strand ko paanch pieces lagte.

### Brute force

Har hisse ke liye table chalao aur har aakhri piece `s` me dhoondho. 5 billion hisson ke saath ye namumkin hai.

### Optimal

Agar koi stretch piece hai, to uske andar ka har chhota stretch bhi piece hai. Isliye sabse lamba piece lena hamesha best hai. Maan lo `far[x]`, `x` se sabse lambe piece ka ant hai. Ghumaaye pieces ke liye `t` ko daayein se baayein `s` ke automaton me chalao, aur seedhe pieces ke liye ulte `s` ke automaton me. `l` se theek `k` pieces wahan lagte hain jo `far` ko `k - 1` baar aur `far` ko `k` baar lagane ke beech hai. Jumps ko squaring se lagao.

## Code likho

Input padho, `exactPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:strand-from-turned-pieces-run]]

Time complexity O(n + m log k) hai aur extra space O(n + m) hai.

Aam galti: automaton state ki length ko match maan lena. State abhi padhe gaye pattern se lambe patterns ka bhi ho sakta hai.

**Greedy "sabse kam pieces" ko jumps bana deta hai, aur jumps ki squaring ho sakti hai.**
