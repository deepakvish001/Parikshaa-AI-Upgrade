Ek bead laboratory ke paas master strand `s` hai. Ek machine uski copies se **pieces** kaatti hai: piece matlab `s` ke ek ya zyada lagataar beads. Copies jitni chahiye utni hain, isliye ek hi piece kai baar use ho sakta hai.

Ek robot arm pieces uthakar unhe ek ke baad ek, left se right, chipkata hai aur `m` beads ka design strand `t` banata hai. Pieces kabhi ulte nahi kiye jaate aur kabhi overlap nahi karte. Size `L` ka arm sirf **zyada se zyada** `L` beads ke pieces utha sakta hai.

Laboratory ne arm abhi kharida nahi hai. **Har size `L = 1, 2, ..., m` ke liye batao ki size `L` ka arm kam se kam kitne pieces se theek `t` bana sakta hai.** Agar koi arm `t` nahi bana sakta, to uska number `-1` hai.

Function `armPlan(s, t)` likho (Python aur C me: `arm_plan`) jo `m` numbers kram se lautaye.
