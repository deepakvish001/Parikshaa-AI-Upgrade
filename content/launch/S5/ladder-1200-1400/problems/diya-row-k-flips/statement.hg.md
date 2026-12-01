Diwali ke liye Pune ki housing society ne main gate par ek lambi line me `n` bijli ke diye lagaye hain. Kuch diye jal rahe hain aur kuch andhere hain. Line ek string `s` ki tarah likhi hai jisme `0` aur `1` hain: `s[i] = 1` matlab diya `i` jal raha hai, aur `s[i] = 0` matlab andhera hai.

Electrician Sunil bhau ke paas ek ajeeb remote hai. Ek **press** theek `k` **padosi** diyon par kaam karta hai, ek block `j, j + 1, ..., j + k - 1` jo wo chunte hain, aur block ke har diye ko **palat** deta hai: jalta diya andhera ho jaata hai aur andhera diya jal uthta hai. Block poori tarah line ke andar hona chahiye, to `0 ≤ j ≤ n - k`.

**Sabse kam presses print karo jo har diya jala dein. Agar ye ho hi na sake, to `-1` print karo.**

Agar har diya pehle se jal raha hai, to jawab `0` hai.

Udaharan ke liye, `k = 3` aur line `00010110` ke saath teen presses kaafi hain: diya 0 se shuru hone wale block par, phir diya 4 par, phir diya 5 par. Isse kam presses se nahi ho sakta.

Function `fewestFlips(s, k)` likho, jo jawab lautata hai. Python aur C me naam `fewest_flips` hai. Line me `200000` diye aur block me `100000` diye ho sakte hain, isliye har press ke har diye ko sach me palatna bahut hi dheema hai.
