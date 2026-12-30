**Ek class `LeafDesk` likho jo kisanon ki bimaar patton ki photos ko urgency aur intezaar ke hisaab se de, aur backlog ke saath workers ki ginti badle.**

Program ek `LeafDesk(step, per, low, high, rest)` banata hai. Pool `low` workers se shuru hota hai, sab idle. Ek worker ke paas ek baar me ek hi photo hoti hai, aur jab tak photo uske paas hai wo busy hai. `now` seconds me hai aur kabhi peeche nahi jaata.

- `add(now, name, urgency)`: photo `now` par aati hai aur wait karti hai. Naam kabhi dobara nahi aata.
- `done(now, name)`: jis worker ke paas ye photo thi uska kaam poora hua. Photo gayi; worker idle hai.
- `crash(now, name)`: jis worker ke paas ye photo thi wo mar gaya. Pool me turant ek worker kam ho jaata hai, `low` se neeche bhi. Photo phir wait karti hai, apne **pehle** arrival time ke saath aur barabari me apni purani jagah par.
- `tick(now)`: neeche ke 3 steps karo aur pair `(size, names)` lautao: step 3 ke baad pool ka size, aur step 2 me di gayi photos ki list, usi kram me.

Baaki methods kuch nahi lautate aur koi photo nahi dete.

**Step 1, badhao.** `waiting` wait karti photos ki ginti hai aur `want = ceil(waiting / per)`, par kam se kam `low` aur zyada se zyada `high`. `want` pool ke size se zyada ho to size `want` ho jaata hai; naye workers turant idle hain, aur `now` aakhri growth ka samay hai.

**Step 2, photos do.** Jab tak koi worker idle hai aur koi photo wait kar rahi hai, sabse zyada score wali photo do

`urgency + floor((now - arrival) / step)`

Barabari par wo photo jo pehle add hui.

**Step 3, ghatao.** Size step 1 wale `want` se zyada ho, aur aakhri growth ko kam se kam `rest` seconds ho chuke hon, to idle workers hatao jab tak size `want` na ho jaaye ya koi idle na bache. Busy worker kabhi nahi hatta.

**Java, C++ aur JavaScript me.**

- Java aur C++: `tick` ek `Tick` lautata hai jisme `size` aur `names` hain.
- JavaScript: `tick` object `{ size, names }` lautata hai.
