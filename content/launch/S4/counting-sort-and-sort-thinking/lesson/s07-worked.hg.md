Hal kiye udaharan 1 se 3 counting sort, sorting kya aasaan karti hai, aur pairing wale sections me hain. Yahan wo **hal kiye udaharan 4** ke saath aamne-saamne hain, jo apna input padhta hai, taaki tum apna data aazma sako.

| udaharan | sawaal | kya dikhata hai |
|---|---|---|
| 1: Bhopal sports day | marks sort karo; students ko house se sort karo | counting sort, saada aur stable |
| 2: Pune bus depot | kareebi arrivals, repeats, distinct, median | 1 sort, phir har sawaal ke liye 1 pass |
| 3: Lucknow akhada | 6 pehelwanon ko 2 tareekon se jodo | padosi aur bahar se andar, brute force se jaanche |
| 4: Chennai marathon | finish order aur har runner ki place | C++ me (value, index) pairs, Java me har item ka 1 `long` |

**Hal kiya udaharan 4.** n runners input order me 1 se n tak numbered hain, aur har ek ka finishing time minutes me hai. Runner numbers finishing order me print karo, barabar time par chhota number pehle. Phir har runner ki place print karo, input order me. Place hai 1 + un runners ki ginti jo strictly tez the. To barabar time wale ek place baant-te hain, aur agli place chhoot jaati hai, jaise `1 2 2 4` me.

Input me pehli line par n hai aur doosri par n times. `212 198 240 198 175 212 230` ke liye sorted (time, index) pairs (175, 4), (198, 1), (198, 3), (212, 0), (212, 5), (230, 6) aur (240, 2) hain. To finish order `5 2 4 1 6 7 3` hai. Sorted list par chalte hue k = 0 ko place 1 milti hai aur k = 1 ko place 2. k = 2 ka time k = 1 jaisa hai, to wo place 2 copy karta hai, aur aise hi aage. Har place runner ke apne index par likhi jaati hai, to place array ko index 0 se print karne par `4 2 7 2 1 4 6` milta hai.

Java program har runner ko 1 `long` me pack karta hai: `(long) t[i] * n + i`. In numbers ko sort karna pehle time se sort karta hai, kyunki time n se guna hua hai aur index n se chhota hai. Barabar time phir index se jaate hain. `long` ka cast guna se **pehle** aata hai: `int` me `t[i] * n` 10^6 ke time aur n = 10^4 par overflow karta hai.

Apna input aazmao: saare times barabar, har time alag, ya n = 1.
