Kuch sawaal doori seemit karte hain: **pichhle k ghanton ke andar ek repeat**. Ek set, ya counts ka map, rakho jisme sirf aakhri k values hon. Har kadam i par: pehle poochho, phir `a[i]` daalo, phir `a[i - k]` hatao, jo ab bahut peechhe hai. Pehle poochhne ka matlab hai ki window me theek i se pehle ki k values hain.

**Saada set nahi, counts rakho.** 2 barabar readings dono window me ho sakti hain. Jab purani bahar jaati hai, saada set value mita deta, par nayi copy abhi andar hai. To value → count rakho, value ke bahar jaane par 1 ghatao, aur 0 par use mitao.

**"Barabar" nahi, "kareeb" ke liye buckets.** Ab sawaal hai: kya zyada se zyada k doori par 2 aisi readings hain jinki values me zyada se zyada t ka farak hai? Har value x ko chaudai `w = t + 1` ke saath bucket number `b = floor(x / w)` do.

- 1 bucket ki 2 values me zyada se zyada t ka farak hai, to wo match hain.
- Jin 2 values me zyada se zyada t ka farak hai, wo 1 bucket me ya bagal wale buckets me hain.

To sirf 3 buckets jaancho: b - 1, b aur b + 1. 2 bagal wale buckets me asli farak compare karo. Har bucket me window ki zyada se zyada 1 value hoti hai: usi bucket me doosri pehle hi match hoti, aur khoj wahin ruk jaati. Window se bahar jaane wali value pehle ki tarah hatao. Poora pass O(n) hai.

**Floor, saada division nahi.** C++ aur Java me `-4 / 3` -1 hai, kyunki division 0 ki taraf round karta hai. Floor -2 hai. Saade division se, w = 3 hone par -2 se 2 tak ki har value bucket 0 me girti hai, aur -2 aur 2 me 4 ka farak hai. Java me `Math.floorDiv` aur C++ me ek chhota helper use karo.

**Hal kiya udaharan 3.** Nashik ka ek cold store har ghante apna temperature likhta hai, degree ke dasve hisse me: `-12 -5 3 -12 8 -5 -4 9 3 8 -11`.

Part A, k = 4 ke saath: ghanta 3 ghante 0 ka -12 dohraata hai, aur ghanta 5 ghante 1 ka -5 dohraata hai. Ghante 8 ka 3 aur ghante 9 ka 8 bhi dohraate hain, par 6 aur 5 ghante peechhe se, window ke bahar. To ginti 2 hai.

Part B 3 rules aazmata hai. k = 1 aur t = 0 ke saath jawab NO hai. k = 2 aur t = 1 ke saath ye ghante 5 aur 6 paata hai: -5 aur -4 bagal wale buckets -3 aur -2 me hain. k = 3 aur t = 0 ke saath ye ghante 0 aur 3 paata hai, 1 bucket me. Brute force har baar sahmat hai.

> **Note:** Brute force har value ko usse pehle ki k values se compare karta hai: O(n·k), n = k = 2·10^5 par 4·10^10 steps tak. Window + buckets O(n) hai.
