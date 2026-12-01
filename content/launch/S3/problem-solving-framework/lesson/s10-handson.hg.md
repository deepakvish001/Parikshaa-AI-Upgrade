**Task: aise pairs jinka sum 3 se divisible ho.** Aapko n integers milte hain, jo negative ho sakte hain. Wo pairs i < j gino jinme a_i + a_j 3 se divisible hai.

4 kadam use karo. Limits O(n²) ko bahar kar deti hain, aur jawab 2^31 paar kar sakta hai. Pehle `countBrute` likho aur 2 samples par use haath se jaancho. Phir observation dhoondo, jaise even-sum pairs me: sum ka 3 se remainder kis par tika hai? `countFast` likho, aur submit se pehle use apne brute se negatives aur 0 wale chhote random arrays par milao. Starter ka `countFast` abhi 0 lautata hai. C++ aur Java ke tests ek hi hain.
