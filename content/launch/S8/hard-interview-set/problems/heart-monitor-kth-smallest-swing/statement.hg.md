**`n` pulse readings ki saari windows me se `k`-th sabse chhota swing batao.**

- **Window** paas paas ki readings ka koi bhi group hai, ek reading se lekar saari tak.
- Window ka **swing** uski sabse badi reading minus sabse chhoti reading hai.

**Har** window ka swing lo aur list ko chhote se bade sort karo. Barabar values alag alag entries rehti hain. Jawab us list ka `k`-th number hai.

Function `kthSwing(pulse, k)` likho (Python aur C me: `kth_swing`).
