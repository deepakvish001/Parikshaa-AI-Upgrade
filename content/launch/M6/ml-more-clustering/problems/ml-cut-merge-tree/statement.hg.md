Ek program ne $n$ bird calls ko bade se bade groups mein joda. Shuru mein har call apna alag group hai, ids `0` se `n - 1` tak. Phir program ne ek ke baad ek $n - 1$ jod kiye. Jod number $i$ (ginti 0 se) ki teen values hain:

- `left[i]` aur `right[i]`: jin do groups ko joda gaya unki ids
- `height[i]`: wo kitni door the

Jod $i$ se bane group ki id `n + i` hoti hai. Heights kabhi nahi girti: `height[i] ≤ height[i + 1]`.

Program tab tak chala jab tak ek hi group bacha, jo zyada ho gaya. Hum use pehle rokna chahte hain, do tareekon se:

- **height se**: har wo jod rakho jiski height **zyada se zyada** `line` hai, baaki bhool jao
- **ginti se**: list ke pehle jod rakho, bas itne ki theek `k` groups bachein

Har tareeka calls `0` se `n - 1` ko ek group number deta hai. Numbers **pehli baar dikhne** ke kram se hain: call 0 group 0 mein hai. Calls par aage badhte hue jab bhi koi call aise group mein ho jo pehle nahi dikha, us group ko agla khaali number milta hai.

**`cut_tree(n, left, right, height, line, k)` likho.** Teeno lists `n - 1` lambai ke arrays hain (`n` 1 ho to khaali). `n` lambai ke do arrays return karo: height se bane group numbers, phir ginti se bane. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
