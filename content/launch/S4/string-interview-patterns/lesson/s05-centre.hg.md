Palindromic substring string ka ek bina gap wala tukda hai jo dono taraf se ek jaisa padha jaata hai. "abaab" me tukde "aba", "aa" aur "baab" palindromes hain. **Sabse lamba kaise dhoondhoge, ya sabko kaise ginoge?**

Brute force har start aur har end aazmaata hai, lagbhag n²/2 tukde, aur har ek ko n steps tak jaanchta hai: O(n³). n = 5000 ke liye ye lagbhag 2·10^10 steps hain.

**Beech se phailao.** Har palindrome ka ek beech hota hai. Ulta socho: ek beech par khade ho aur bahar ki taraf badho, har taraf 1 kadam, jab tak dono taraf match karein. Jab match rukta hai, is beech wale har palindrome mil chuke hain, aur sabse chauda aakhri match hai.

Beech 2 tarah ke hote hain:

- **odd centre**: 1 character, jaise "aba" me "b". lo = hi = i se shuru karo.
- **even centre**: 2 characters ke beech ka gap, jaise "abba" ka beech. lo = i, hi = i + 1 se shuru karo.

n characters ki string me n odd centres aur n - 1 even centres hain: kul 2n - 1. 1 loop dono ko dekh leta hai: c ko 0 se 2n - 2 tak chalao, `lo = c / 2` aur `hi = lo + c % 2` rakho. Even c odd centre deta hai, odd c gap deta hai.

Har safal kadam theek 1 naya palindrome dhoondhta hai, isliye wahi loop saare palindromic substrings **ginta** bhi hai: har match par 1 jodo. Ye **sabse lamba** bhi deta hai: dekha gaya sabse chauda span rakho, aur tie par pehla rakho agar sawaal sabse baaya maangta hai.

**Time.** Har centre zyada se zyada n / 2 kadam badhta hai, to worst case me total O(n²) hai, jaise "aaaa…a", jahan har centre jitna ho sake utna badhta hai. Random text par zyadatar centres 1 ya 2 kadam ke baad ruk jaate hain. Extra space O(1) hai: sirf indexes, koi copy nahi.

| tareeka | time | extra space |
|---|---|---|
| har tukda, jaancha hua | O(n³) | O(1) |
| 2n - 1 centres se phailao | O(n²) | O(1) |
| Manacher ka algorithm (aage ka chapter) | O(n) | O(n) |

Lagbhag 5000 tak ke n ke liye O(n²) wala tareeka hi interviewers expect karte hain, kyunki ye chhota hai aur ise galat likhna mushkil hai. Section 8 ise bead string "abaab" par, centre dar centre, chalata hai.

> **Note:** Sirf jaanchne ke liye loop ke andar substrings mat banao. `s[lo]` aur `s[hi]` compare karo aur 2 indexes khiskao; jawab ke liye bilkul aakhir me 1 substring banao.
