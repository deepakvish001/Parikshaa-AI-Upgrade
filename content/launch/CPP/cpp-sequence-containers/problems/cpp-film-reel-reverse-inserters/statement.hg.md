Film reel par chaar functions likho; reel frame numbers ka `deque<int>` hai, pehla frame front par. Clip apne frames ka order rakhti hai.

- `void addFront(deque<int>& reel, const vector<int>& clip)`: poori clip pehle frame se pehle.
- `void addBack(deque<int>& reel, const vector<int>& clip)`: poori clip aakhri frame ke baad.
- `void addAfterTitle(deque<int>& reel, const vector<int>& clip)`: clip pehle frame (title) ke theek baad. Reel khaali ho to clip hi reel.
- `vector<int> lastFrames(const deque<int>& reel, int m)`: aakhri `m` frames, **sabse aakhri pehle**. `m` se kam hon to sab.

`x` se shuru `k` frames wali clip mein `x, x+1, …, x+k-1`. Reel lambi ho sakti hai, to clip jodne par poori reel dobara na bane.
