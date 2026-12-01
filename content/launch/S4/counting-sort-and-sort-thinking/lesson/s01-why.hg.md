`elementary-sorts` me tumne 3 sorts haath se likhe the, aur `sorting-with-comparators` me library ko bulaya tha. Ye sab ek baar me 2 items ko **compare** karte hain, aur jo bhi sort sirf compare karta hai use worst case me lagbhag n log n comparisons chahiye. Ye chapter 2 nayi cheezein jodta hai.

- **Bina compare kiye sorting.** Jab values chhote whole numbers hon, jaise 0 se 100 tak ke marks, to tum gin sakte ho ki har value kitni baar aayi, aur values ko kram me likh sakte ho. Yahi **counting sort** hai. Ye O(n + K) time leta hai, jahan K mumkin values ki ginti hai. Iska stable version poore records ko ek chhoti key se sort karta hai aur barabar wale input order me rakhta hai.
- **"Pehle sort karo" wali soch.** Kai sawaal bikhri list par mushkil aur sorted list par aasaan hote hain: 2 sabse kareebi values, repeats, gayab numbers, median, pairs banane ka sabse achha tareeka. Kisi bhi naye problem par ek achha pehla sawaal hai: **kya input ko shuffle karne se jawab badalta hai?** Agar nahi, to tum sort karne ke liye azaad ho.

| sort ke baad | kya aasaan hota hai | sort ke baad kharch |
|---|---|---|
| closest pair | wo hamesha 2 padosi hote hain | O(n) |
| repeats aur distinct values | barabar values 1 run me baithti hain | O(n) |
| gaps aur gayab numbers | padosiyon ki har jodi dekho | O(n) |
| median, k-th smallest | index n / 2 ya k - 1 padho | O(1) |
| greedy pairing | padosiyon ko jodo, ya sabse chhote ko sabse bade se | O(n) |

Ek pech hai. Sorting **positions** ko phenk deti hai. Agar jawab "kaunsa runner" ya "kahan" hai, to har value ke saath uska asli index bhi le kar chalna padega. Chapter radix sort, bucket sort, aur sabse bade gap ke liye ek badhiya O(n) trick se khatam hota hai jo pigeonhole idea use karti hai.

> **Note:** n = 2 · 10^5 wale contest me library sort aur counting sort dono aaram se pass hote hain. Counting sort tab jeet-ta hai jab n millions me ho, jab counts waise bhi chahiye hon, ya jab interviewer O(n) maange.
