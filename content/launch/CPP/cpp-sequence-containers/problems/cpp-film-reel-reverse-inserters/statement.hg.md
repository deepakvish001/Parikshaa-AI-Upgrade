Ek editor film jod raha hai. Reel frame numbers ka `deque<int>` hai, pehla frame front par. Studio se naye clips aate hain, aur har clip ko apne frames ka order rakhna hai.

**Ye chaar functions likho:**

- `void addFront(deque<int>& reel, const vector<int>& clip)`: poora clip reel ke pehle frame se pehle jaata hai.
- `void addBack(deque<int>& reel, const vector<int>& clip)`: poora clip aakhri frame ke baad jaata hai.
- `void addAfterTitle(deque<int>& reel, const vector<int>& clip)`: clip pehle frame (title) ke theek baad jaata hai. Reel khali ho to clip hi reel ban jaata hai.
- `vector<int> lastFrames(const deque<int>& reel, int m)`: aakhri `m` frames, **sabse aakhri wala pehle**. Reel mein `m` se kam frames hon to saare do.

In ke aas paas ka program likha hua hai. Number `x` se shuru hone wale `k` frames ke clip mein `x, x+1, …, x+k-1` hote hain. Reel lambi ho sakti hai, to clip jodte waqt poori reel dobara nahi banani chahiye.
