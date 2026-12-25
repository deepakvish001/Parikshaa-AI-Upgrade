`n` pahaadi gaon `n - 1` sadkon se jude hain, aur kisi bhi gaon se kisi bhi gaon ja sakte ho. Ek gaon se doosre tak ke safar me **rides** ginte hain: har sadak ya ropeway ki ek ride.

Sadak `i` gaon `u[i]` aur `v[i]` ko jodti hai. Jab wo marammat ke liye band hoti hai, gaon do group me bat jaate hain. Tab zila **ek temporary ropeway** lagata hai jo pehle group ke ek gaon ko doosre group ke ek gaon se jodta hai. Wo aise koi bhi do gaon chun sakta hai, band sadak ke dono sire bhi. Wo unhe aise chunta hai ki **sabse lamba safar**, yaani kisi do gaon ke beech sabse zyada rides, jitna ho sake utna chhota ho.

**Har sadak `i` ke liye batao ki sirf sadak `i` band ho to ye sabse chhota "sabse lamba safar" kitna hai.** Har sadak ko alag se socho: baaki sab khuli hain aur pehle wala koi ropeway nahi bacha.

Function `worstTrips(n, u, v)` likho (Python aur C me: `worst_trips`) jo sadkon ke order me `n - 1` jawab lautaye.
