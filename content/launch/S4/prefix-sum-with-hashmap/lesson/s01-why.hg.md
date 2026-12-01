2 tools tum pehle se jaante ho. **Prefix sum** kisi bhi stretch ka total 1 subtraction me de deta hai. **Hash map** yaad rakhta hai ki tumne kya dekha, aur "kitni baar?" ka jawab average O(1) me deta hai. Ye chapter dono ko jodta hai. Saath milkar wo array ke stretches (subarrays) ke sawaalon ka jawab 1 pass me dete hain, tab bhi jab values negative ho sakti hain.

| sawaal kya poochhta hai | map kya rakhta hai | din r par kya dhoondhte ho |
|---|---|---|
| kitne stretches ka total theek k hai? | prefix → kitni baar dekha | `pre - k` |
| total k wala sabse lamba stretch kaunsa hai? | prefix → pehla index | `pre - k` |
| kitne stretches me 0s aur 1s barabar hain? | ±1 ka prefix → kitni baar | `pre` |
| kitne stretches ka total k se divisible hai? | prefix mod k → kitni baar | wahi remainder |
| average theek t wala sabse lamba stretch kaunsa hai? | `a - t` ka prefix → pehla index | `pre` |

Har stretch jaanchna O(n²) hai: n = 2·10^5 ke liye lagbhag 2·10^10 kadam, bahut dheema. Prefix + map wala pass n map kadam hai.

Ye sawaal asli kaam me aate hain. Ek dukaan wo din chahti hai jinka profit milkar target banta hai. Ek team jeet aur haar barabar wale matches ka sabse lamba daur chahti hai. Ek sensor log aisa samay chahta hai jiski readings ka average theek safe level ho.

Har din r par pass ek hi sawaal poochhta hai: **kaunsa pichhla prefix, aaj ke prefix me se ghataane par, wo chhodta hai jo mujhe chahiye?** Map pichhle prefixes rakhta hai, to jawab 1 lookup hai.

> **Note:** Kram wahi hai jo `hashing-patterns` me tha: pehle dhoondho, phir aaj ka prefix daalo. Yahan ek aur line zaroori hai, khaali prefix ki shuruaati entry. Section 6 poora usi par hai.
