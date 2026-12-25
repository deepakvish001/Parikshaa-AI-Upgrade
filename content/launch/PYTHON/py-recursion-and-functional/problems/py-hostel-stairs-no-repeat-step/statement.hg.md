Hostel ka ek ladka seedhiyan chadhta hai. Ek jump mein wo `k` allowed sizes mein se koi ek chadh sakta hai, par **lagatar do jumps ka size kabhi ek jaisa nahi** ho sakta. Ek way matlab order mein jump sizes ki list.

**Function `ways(n, last, sizes, memo)` likho** jo `1000003` se modulo lekar batata hai ki theek `n` aur steps chadhne ke kitne ways hain jab pichhla jump `last` size ka tha. Pehle jump se pehle `last` `0` hota hai. Jab `n` `0` ho to theek ek way hai: kuch mat karo.

Program `q` sawaal `ways(n, 0, sizes, memo)` poochta hai aur har call ko **wahi dict** `memo` deta hai, jo shuru mein khali hai. Usme answers rakho taaki koi kaam do baar na ho.
