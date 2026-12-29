Har din ke liye batao kitne din baad paani ka level us din se `c` se zyada upar jaata hai.

`a[1], a[2], …, a[n]` har din ka water level hai. Din `d` par bandhi naav tab tak safe hai jab tak level din `d` se zyada se zyada `c` upar rahe. **Danger day** pehla baad wala din `j > d` hai jisme `a[j] > a[d] + c`; theek `c` badhna safe hai.

**Har din `d` ke liye `j − d` print karo**, ya danger day na ho to `-1`.

Jaise `c = 2` aur levels `3 1 4 6 2 7`: din 1 (level 3) ko 5 se upar chahiye, pehli baar din 4 (level 6): 3. Din 3 (level 4) ko 6 se upar: din 4 par theek 6, safe, to din 6: 3. Din 4 (level 6) ko 8 se upar kabhi nahi: `-1`.

`daysToDanger(a, c)` likho (Python aur C me: `days_to_danger`) jo `n` jawab lautaye. 120000 din ho sakte hain, aur har din se aage chalne me `n²/2` steps lag sakte hain, to `O(n log n)` ya tez chalao.
