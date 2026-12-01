5 hal kiye udaharan un sections me hain jo wo sikhate hain. Yahan wo saath-saath hain, taaki tum 1 chun kar phir chala sako.

| udaharan | section | sawaal | kya dikhata hai |
|---|---|---|---|
| 1: stationery shop | greedy kya hai | budget me sabse zyada items | sabse sasta pehle, jab agla item fit na ho to `break`, saare 4096 subsets se check |
| 2: ration counter | exchange argument | sabse kam total waiting | 1 adjacent swap total ko theek 7 − 2 = 5 se ghataata hai; shortest first saare 720 orders ko harata hai |
| 3: 4 rules | counter-examples | sabse zyada talks ke liye kaunsa rule? | haath se bane counter-examples, phir 3000 cases par brute force ke khilaaf random stress test |
| 4: teams aur beds | sort + greedy shapes | players ke pairs; students ko beds | padosi kinaaron ko harate hain, 229 vs 183; sorted matching 11 deti hai, 720 me best |
| 5: coin systems | greedy kab fail hota hai | sabse kam coins | input se padhe 4 coin systems par greedy vs DP table |

**Inhe kaise use karein.** Run dabane se pehle output ka andaaza lagao. Hal kiye udaharan 1 me 500 ke budget ke liye sorted prices khud jodo jab tak jod 500 ke paar na jaaye: tumhe 8 items par rukna chahiye. Hal kiye udaharan 2 me program ke 133 print karne se pehle sabse bure order ka andaaza lagao. Hint: wo best wale ka ulta hai.

**Hal kiye udaharan 5 ka input badlo.** Ye coin systems ki ginti padhta hai, phir har ek ke liye k, k coins aur test karne ka sabse bada amount. `1 2 4 8` try karo: 2 ki powers kabhi nahi haarti. `1 10 25` try karo, ek purane videshi system ke coins: greedy 30 ko 25 + 1 + 1 + 1 + 1 + 1 se deta hai, 6 coins, jabki 10 + 10 + 10 sirf 3 hai. Coin 1 ke bina ek system try karo, jaise `3 5`, aur table dekho: kuch amounts diye hi nahi ja sakte, to wo `INT_MAX` rakhte hain, aur greedy ek naye tareeke se fail hota hai.

**Hal kiya udaharan 3 badlo.** Iske random cases fixed seed wale ek chhote generator se aate hain, isliye C++ aur Java runs same lines print karte hain. Seed badlo, ya talks lambi karo, aur dekho har rule kitni baar fail hota hai. Fewest clashes aur earliest finish ki 0 wali 2 rows aksar 0 hi rahengi, aur unme se sirf 1 iski haqdaar hai.
