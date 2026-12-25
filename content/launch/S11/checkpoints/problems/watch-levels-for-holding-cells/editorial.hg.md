## Samasya

**Har cell ko aisa level do ki saare orders maane jaayen aur levels aur corridors ka total kharcha sabse kam ho.**

```text
Input     Output
2 3 1 1   9
9 6 0
1 7 20
1 2 2
1 2 1
```

Levels 3 aur 2 ka kharcha 0 aur 7 hai. Corridor 2 guna 1 jodta hai. Total 9 hai, aur order sahi hai kyunki 3 minus 2 barabar 1 hai.

## Samasya samjho

- Ek level `k-1` haan ya na wali baatein hain: kam se kam 2, kam se kam 3, aur aage.
- Corridor har us baat ke liye `w` deta hai jis par uske do cells alag hain.
- Order kehta hai: agar `a` kam se kam `t` hai, to `b` kam se kam `t-d` hai.

> **Note:** Har kharcha ya to do baaton ke alag hone par lagta hai, ya ek cell ka apna dam hai. Cut yahi naap sakta hai.

## Hal tak pahuncho

### Example 1: do cells jo ulte siron par jaana chahte hain

k = 2 lo. Cell 1 ka kharcha 0 phir 5, cell 2 ka 5 phir 0, aur corridor ka dam 3 hai. Unhe alag rakhne ka kharcha 0 + 0 + 3 = 3 hai. Dono ko level 1 par rakhna 5 hai, to jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki best choice jaan boojhkar corridor ka dam de sakti hai.

### Brute force

Saari `k^n` choices try karo. 60 cells aur 20 levels par ye namumkin hai.

### Optimal

Har cell ke liye source se "kam se kam 2" se "kam se kam k" wale nodes hote hue sink tak ek chain banao. Node "kam se kam t" se nikalne wali edge par level t ka kharcha rakho. Use kaatne ka matlab level t hai. Bahut badi ulti edges lagao taaki chain ek hi baar kate. Corridor uske cells ke barabar nodes ke beech dono taraf capacity `w` ki edges banta hai. Order "a kam se kam t" se "b kam se kam t-d" tak ek bahut badi edge banta hai. Maximum flow hi jawab hai, aur bahut badi value jitna flow matlab koi choice nahi.

## Code likho

Input padho, `quietestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:watch-levels-for-holding-cells-run]]

Time complexity O(V² · E), V ≈ n·k, E ≈ (n + m + r)·k; far faster in practice hai aur extra space O((n + m + r) · k) hai.

Aam galti: ulti edges bhool jaana. Tab cut ek chain ko do baar paar kar sakta hai aur aisa kharcha batata hai jo kisi asli choice ka nahi.

**Jab har variable ek level chunta hai aur jodiyan doori ka dam deti hain, to har variable ki chain banao aur cut lagao.**
