Greedy aisa tareeka nahi hai jo sahi rule ke saath hamesha chal jaaye. Kuch problems me koi sahi greedy rule hota hi **nahi**, aur imaandaar jawab hai "doosra tool use karo".

**Coins.** Kisi amount ka change sabse kam coins me do. Greedy rule: sabse bada coin jitni baar fit ho use lo, phir agla, aur aise hi. Indian coins aur notes `1 2 5 10 20 50` ke saath ye hamesha sahi hai; hal kiya udaharan 5 har amount 1 se 300 tak check karta hai. Ab coins ko `1 3 4` aur amount ko 6 kar do. Greedy 4 leta hai, phir 1 aur 1: 3 coins. Best 3 + 3 hai: 2 coins.

Exchange argument kahan tootta hai? Greedy ko saabit karne ke liye hum best jawab ke ek hisse ko greedy ke pehle coin, 4, se swap karte. Par best jawab 3 + 3 hai. Usme se 4 nikaalne par 2 bachta hai, aur 2 ko 1 ke 2 coins chahiye, to swap use bura bana deta hai. **Greedy choice property fail hoti hai**: 6 ke kisi best jawab me 4 nahi hai.

Hal kiya udaharan 5 input se 4 coin systems padhta hai, ek chhoti table se har amount ke liye asli sabse kam coins nikaalta hai, aur wo amounts list karta hai jahan greedy haarta hai:

| coins | test kiye amounts | greedy kahan haarta hai | pehli haar |
|---|---|---|---|
| `1 3 4` | 1 se 20 | 4 amounts | 6: greedy 3 coins, best 2 |
| `1 2 5 10 20 50` | 1 se 300 | kahin nahi | - |
| `1 7 10` | 1 se 40 | 9 amounts | 14: greedy 5 coins, best 2 (7 + 7) |
| `1 5 6 9` | 1 se 30 | 10 amounts | 11: greedy 3 coins, best 2 (5 + 6) |

Jo table ye banata hai wo **dynamic programming** hai: amount x ka best jawab x minus har coin ke best jawabon se aata hai. Stage S7 DP theek se sikhata hai. Abhi ke liye table ko ek aise check ki tarah padho jo hamesha sahi hai, wahi role jo baaki examples me brute force nibhata hai.

**Ek aur classic fail: knapsack.** Ek bag 10 kg uthata hai. Items 6, 5 aur 5 kg ke hain aur unki keemat 30, 20 aur 20 rupaye hai. Value per kg wala greedy 6 kg wala item leta hai (5 rupaye per kg, sabse accha rate); uske baad sirf 4 kg bachte hain, aur kuch aur fit nahi hota: 30. Best 5 kg wale 2 items hain: 40. Agar item ka hissa le sakte, to rate wala greedy sahi hota; poore items ke saath nahi.

**Khatre ke nishaan** ki greedy fail ho sakta hai:

- Ek choice bache hue hisse ko aise badalti hai jo rule dekh nahi sakta (4 ka coin lene ke baad bacha 2).
- Best jawab ko kai chhoti choices jodni padti hain jo akele me har ek buri lagti hai.
- Tumhe counter-example mil gaya. Tab rule ko special cases se theek karne ki koshish band karo; wo kam hi accha khatam hota hai. DP, pruning ke saath brute force, ya ek smarter search socho.
