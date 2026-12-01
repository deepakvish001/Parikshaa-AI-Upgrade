Chalo jawab par ek search haath se chalate hain. Kochi ke ek suburb tak ki road 45 km lambi hai, charging points km `0 6 15 19 28 34 45` par. Tum zyada se zyada 2 baar charge karne ruk sakte ho. **Sabse chhoti battery range R kya hai?**

Gaps 6, 9, 4, 9, 6 aur 11 hain, to `lo = 11`: isse kam me aakhri leg namumkin hai. `hi = 45`, poori road, jise koi stop nahi chahiye. Har probe greedy check chalata hai: chalte raho, aur battery khatam hone se pehle wale aakhri point par charge karo.

| lo | hi | mid | stops kahan | stops | ok? | move |
|---|---|---|---|---|---|---|
| 11 | 45 | 28 | 28 | 1 | haan | ans = 28, hi = 27 |
| 11 | 27 | 19 | 19, 34 | 2 | haan | ans = 19, hi = 18 |
| 11 | 18 | 14 | 6, 19, 28, 34 | 4 | nahi | lo = 15 |
| 15 | 18 | 16 | 15, 28, 34 | 3 | nahi | lo = 17 |
| 17 | 18 | 17 | 15, 28 | 2 | haan | ans = 17, hi = 16 |

Search `lo = 17`, `hi = 16` aur `ans = 17` par khatam hota hai. Table me 3 cheezein dekho.

- **Check plan badalta hai, sirf ginti nahi.** R = 19 par stops 19 aur 34 par hain; R = 17 par wo 15 aur 28 par chale jaate hain. Search ko plan kabhi nahi chahiye, sirf "zyada se zyada 2?".
- **35 possible jawabon ke liye 5 probes.** 11 se upar ka scan yahan check 7 baar chalata, par 10^9 km ki road par wo use 10^9 baar tak chalata. Search ko lagbhag 30 chahiye.
- **R = 18 kisi ne try nahi kiya.** Hum bina check ke jaante hain ki wo chalta hai: 17 chalta hai, aur check monotonic hai.

Dry-run program har probe ki 1 line print karta hai. Player me chamakte cells wo points hain jahan scooter current mid ke liye charge karta hai, aur variables `lo`, `hi`, `mid`, stop count aur `ans` dikhate hain. Play dabane se pehle table ke aakhri 4 columns dhak do aur unhe khud bharo.
