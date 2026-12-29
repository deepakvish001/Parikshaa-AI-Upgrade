Seedhi chadhne ke ways gino jab **lagataar do jumps ka size kabhi ek jaisa nahi** ho sakta. Ek jump `k` allowed sizes me se koi ek chadh sakta hai. Ek way matlab order me jump sizes ki list.

**Function `ways(n, last, sizes, memo)` likho** jo `1000003` se modulo lekar **return kare** ki theek `n` aur steps chadhne ke kitne ways hain jab pichhla jump `last` size ka tha. Pehle jump se pehle `last` `0` hota hai. Jab `n` `0` ho to theek ek way hai: kuch mat karo.

Program `q` sawaal `ways(n, 0, sizes, memo)` poochta hai aur har call ko **wahi dict** `memo` deta hai, jo shuru me khaali hai. Usme answers rakho taaki koi kaam do baar na ho.
