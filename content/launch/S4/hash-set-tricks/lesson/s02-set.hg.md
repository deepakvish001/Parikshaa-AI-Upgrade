Set har key ko ek baar rakhta hai aur 1 sawaal ka jawab deta hai: **kya x isme hai?** C++ me ye `unordered_set<int>` hai `s.count(x)` ke saath. Java me ye `HashSet<Integer>` hai `s.contains(x)` ke saath. Dono average O(1) lete hain.

Insert karna bhi kuch batata hai. C++ me `s.insert(x).second` sirf tab `true` hai jab x naya tha. Java me `s.add(x)` sirf tab `true` lautata hai jab x naya tha. Wo 1 bit matlab "pehli baar" ya "repeat". Hal kiya udaharan 2 isse double booking pakadta hai, aur dry run isse dohrayi shuruaat chhodta hai.

3 aadatein set ko bahut taakatwar banati hain:

1. **Sirf x nahi, padosiyon ke baare me poochho.** Set `x - 1`, `x + 1`, `T - x` ya cell `(r, c + 1)` ka jawab bhi utni hi tezi se deta hai. Is chapter ki zyaadatar tricks ek samajhdaar padosi wala sawaal hain.
2. **Ek baar banao, phir kai baar poochho.** n inserts O(n) lete hain. Uske baad har sawaal O(1) hai. Inserts aur sawaal mile-jule bhi aa sakte hain, ek baar me 1.
3. **Set bhool jaata hai kitne.** Agar andar 2 barabar values ho sakti hain aur sirf 1 bahar jaati hai, to tumhe counts chahiye: value se count ka map, jaise `hashing-patterns` me. Section 5 ke window ko theek yahi chahiye.

Jaise, values `4 1 3 2 2 9` set {1, 2, 3, 4, 9} deti hain jiska size 5 hai. Kya 5 hai? Nahi. Kya 3 + 1 hai? Haan. Kya 9 - 1 hai? Nahi, to 9 apna alag run shuru karta hai.

Hash set hamesha sabse achha auzaar nahi. Agar values chhoti hain, maan lo 0 se 10^6, to flags ka array (`vector<bool>` ya `boolean[]`) tez aur aasaan hai. Agar order chahiye, jaise sabse chhoti value ya agli badi, to O(log n) me `set` ya `TreeSet` lo, ya sort karo.

> **Note:** C++ set me `s[x]` nahi hota, par map me hota hai, aur `m[x]` x ko value 0 ke saath daal deta hai. Sirf dekhne ke liye `count` ya `find` use karo.
