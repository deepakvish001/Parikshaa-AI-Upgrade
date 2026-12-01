Sorting ka kharch O(n log n) hai, ek baar. Uske baad kai sawaalon ko sirf 1 pass chahiye, kyunki sorted order judi hui values ko paas-paas rakh deta hai.

- **Closest pair.** Sabse chhote antar wali 2 values sorted order me hamesha padosi hoti hain. Kyun: agar a ≤ b ≤ c, to b - a ≤ c - a, yaani beech wali value hamesha utni hi ya zyada kareeb hai. Saare n(n - 1)/2 pairs nahi, sirf n - 1 padosi pairs jaancho.
- **Repeats aur distinct values.** Barabar values 1 block me aa jaati hain, ek **run** me. 2 indices se chalo: jab tak `a[j] == a[i]`, `j` daayen badhta hai, to run `a[i..j-1]` hai aur uski lambai j - i hai. Runs ki ginti distinct values ki ginti hai.
- **Gaps aur gayab numbers.** Padosi a[i] aur a[i + 1] ke beech gap a[i + 1] - a[i] hai, aur a[i] + 1 se a[i + 1] - 1 tak ke numbers gayab hain. 1 pass sab dhoondh leta hai.
- **Median aur k-th smallest.** Sort ke baad k-th smallest `a[k - 1]` hai, aur odd n ka median `a[n / 2]` hai.
- **Kya 2 lists me same values hain?** Dono ko sort karo aur jagah-jagah compare karo.

**Hal kiya udaharan 2.** Pune ka ek bus depot likhta hai ki 11 buses me se har ek kis minute (6:00 ke baad) aayi: `48 15 92 33 15 70 61 33 88 7 33`. Sort karne par ye `7 15 15 33 33 33 48 61 70 88 92` hai.

- Sabse kareebi 2 arrivals 15 aur 15 hain, gap 0. Repeat hamesha sabse chhota mumkin gap deta hai, 0, aur padosi scan use dhoondh leta hai.
- Program jawab ko dheeme tareeke se bhi jaanchta hai. Saare 55 pairs wahi gap 0 dete hain, jabki sorted tareeke ne sirf 10 padosi pairs dekhe.
- Repeats hain 15 do baar aur 33 teen baar. 8 distinct minutes hain, aur median 33 hai.

n = 2 · 10^5 ke liye dheema tareeka lagbhag 2 · 10^10 checks hai. Sort plus 1 pass lagbhag 4 · 10^6 steps hai.

> **Note:** Run loop `while (j < n && a[j] == a[i]) j++;` pehle `j < n` jaanchta hai. 2 tests ki jagah badal do, to aakhri run `a[n]` padhta hai, array ke ant ke paar.
