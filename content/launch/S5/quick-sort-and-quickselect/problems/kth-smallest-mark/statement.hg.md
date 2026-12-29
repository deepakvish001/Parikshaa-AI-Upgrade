Tumhe `n` students ke season totals, bina order ke, aur `q` numbers `k` diye hain. **Har ek ke liye `k`-th sabse chhota total print karo.** 1st sabse kam aur `n`-th sabse zyada. Barabar totals ek ek karke ginte hain: `10 20 20 30` me 2nd aur 3rd dono 20 hain.

**Quickselect** se `kthSmallest(a, k)` likho (Python aur C me: `kth_smallest`; C me ye `n` bhi leta hai): random pivot value chuno, chhote, barabar aur bade me baanto, aur sirf jawab wale hisse me dhoondo. Ye `a` ka order badal sakta hai, isliye har sawaal ko apni copy do.

Kuch lists sorted, ulti, ya sab barabar hain. Ek baar sort karke index `k - 1` padhna bhi sahi hai; editorial dono ko compare karta hai.
