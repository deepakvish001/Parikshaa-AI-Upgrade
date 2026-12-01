- **Idea**: "sabse accha x kya hai?" ko "**kya x se ho sakta hai?**" me badlo. Agar haan/nahi ke jawab F...F T...T chalte hain, to sabse accha x first true hai; agar T...T F...F chalte hain, to last true.
- **Template** (is course ka akela): closed `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`. First true: haan par `ans = mid; hi = mid - 1`, `ans` `hi + 1` se shuru. Last true: haan par `ans = mid; lo = mid + 1`, `ans` `lo - 1` se shuru.
- **Monotonic**: 1 sentence me bolo kyun. "Agar x chalta hai, to x + 1 chalta hai, kyunki wahi plan ab bhi chalta hai." "theek", "divisible" aur upar-phir-neeche wale functions se bacho.
- **Check**: aksar ek O(n) greedy jo gin-ta hai ki x kya maangta hai: stops, tanks, vans, closings. Jitni der se ho sake charge karo; har group ko jitna bada ho sake banao; pehli kaafi door wali jagah rakho. Ise greedy-basics ki tarah stays ahead ya exchange se saabit karo.
- **Range**: `lo` sabse chhota possible jawab (sabse lamba gap, 0 ya 1), `hi` aisi value jo pakka chale (poori road, poora span, sabse dheema time). Dil khol kar range dene me sirf kuch probes lagte hain.
- **Overflow**: jod aur ginti `long long` / `long` me; multiply se pehle `r > N / x` test karo; jod limit paar kare to roko; `hi + 1` ko type ke andar rakho.
- **Minimise the maximum**: "har group ki cost zyada se zyada x" ka first true. **Maximise the minimum**: "har gap kam se kam d" ka last true.
- **Cost**: log2(range) × check, 10^18 ke liye bhi lagbhag 60 probes, to O(n log(range)), aur zaroorat ho to search se pehle 1 sort.

Neeche ka revision card yahi baatein 1 jagah rakhta hai. Phir hands-on task try karo: last true aur jaldi rukne wale 64-bit jod se mila scholarship cap.
