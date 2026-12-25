Dock par `n` containers ek line me pade hain. Container `i` ka weight `a_i` hai. Crane line ko **lifts** me uthati hai. Har lift kuch padosi containers leti hai, aur saari lifts milkar har container ko theek ek baar leti hain. Yani ek plan line ko lagataar groups me kaatne ka tareeka hai.

Crane group ke do siron ko hook karti hai. Lift **safe** hai agar group ka koi sabse bhaari container uska pehla ya aakhri ho. Agar kai containers ka sabse zyada weight same hai, to unme se ek ka sire par hona kaafi hai.

**Gino ki kitne plans me har lift safe hai.** Ginti ko `1000000007` se modulo karke batao.

Function `countPlans(n, a)` likho (Python aur C me: `count_plans`) jo ye ginti lautaye.
