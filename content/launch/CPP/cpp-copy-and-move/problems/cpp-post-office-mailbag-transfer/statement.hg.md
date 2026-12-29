Sahi copy, move aur clean-up wali mailbag class banao. Bhare bag mein `new int[len]` wale array mein `len` letter codes hain; **khali bag** ke paas koi array nahi. Post office mein bags ke liye `k` jagah hain.

**Class `Mailbag` likho:**
- `Mailbag()` khali bag, aur `Mailbag(int len, int start)` codes `start`, `start+1`, ..., `start+len-1` ke saath.
- Copy constructor aur copy assignment: target ko **apne** codes milte hain. Khali bag ki copy khali bag hoti hai.
- Move constructor aur move assignment: codes **bina copy** ke chale jaate hain, aur source khali ho jaata hai.
- `a = a` aur `a = std::move(a)` kuch nahi badalte.
- Destructor. Jo array ab koi use nahi karta wo turant free hona chahiye.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`.

Class ke aas paas ka program likha hua hai. Har step ke baad wo maujood arrays ki ginti bhi print karta hai.
