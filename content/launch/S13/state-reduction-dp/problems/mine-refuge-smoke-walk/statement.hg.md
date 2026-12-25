Ek coal mine me `n` chambers hain. Chamber `1` sabse upar hai, aur baaki har chamber `i` ek tunnel se chamber `up[i]` se juda hai, jiska number chhota hai. Miners tunnel me dono taraf chal sakte hain.

Safety officer kuch chambers ko, kam se kam ek ko, **refuge** banata hai. Chamber `v` me refuge ka kharcha `cost[v]` hai. Alarm bajne par chamber `v` ke saare `crew[v]` miners ek saath ek hi refuge tak chalte hain, wo jo plan ke liye best ho. Har tunnel ke saath dhuan badhta hai. Isliye agar wo `d` tunnels chalte hain, to plan par `crew[v] · d · d` ka charge lagta hai. Jis crew ka apna chamber refuge hai wo nahi chalti aur uska charge zero hai.

Plan ka **bill** uske saare refuges ka kharcha plus saari crews ke charges hai. **Sabse chhota possible bill nikaalo.**

Function `safestPlan(n, up, crew, cost)` likho (Python aur C me: `safest_plan`) jo ye number lautaye.
