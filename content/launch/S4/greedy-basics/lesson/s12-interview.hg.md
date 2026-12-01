Interviews me greedy sawaal code se zyada reasoning test karte hain. Code aksar 10 lines ka hota hai; follow-up hota hai "ye sahi kyun hai?" ya "agar rule alag hota to?". Aam sawaal: 1 room me sabse zyada meetings, budget me sabse zyada items, sabse kam total waiting, sabse acche ya sabse kam jod ke liye pairing, array ke end tak jump karna, change dena, aur wo coin system jahan greedy fail hota hai.

Interviewers kya sunna chahte hain:

- **Rule, zor se bola hua, sort key ke saath.** "Main end time se sort karta hoon aur har wo meeting leta hoon jo aakhri end par ya uske baad shuru ho."
- **Obvious galat rule ka counter-example.** "Start se sort karna `[0,10] [1,2] [3,4]` par fail hota hai." Poochhe jaane se pehle ye kehna dikhata hai ki tum apne ideas khud test karte ho.
- **Proof ka sketch.** "Exchange: kisi bhi best schedule me pehli meeting ko us meeting se swap karo jo sabse pehle khatam hoti hai; kuch clash nahi karta, aur ginti same rehti hai."
- **Complexity aur overflow.** "Sort ke liye O(n log n), pass ke liye O(n), aur total ek 64-bit number hai."
- **Kab rukna hai ye jaanna.** Agar interviewer aisa case de jahan tumhara greedy fail ho, to use patch mat karo. Kaho ki yahan greedy choice property fail hoti hai, aur DP ya search par jao.

Contests me greedy kahaniyon ke peeche chhupta hai, aur n ≤ 2 · 10^5 jaisi limits O(n log n) se dheemi har cheez ko rok deti hain. Aam plan: sort karne ki key dhoondho, use 3 ya 4 chhote cases par todne ki koshish karo, phir sort aur 1 pass likho. Agar pakka na ho, to n ≤ 8 ke liye ek brute force likho aur submit karne se pehle random inputs par compare karo. 5 minute ki stress testing galat jawab ki penalty se sasti hai.
