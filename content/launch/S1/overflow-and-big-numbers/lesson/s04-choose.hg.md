Code se pehle **har variable aur har nateeje ki sabse badi value** dhoondho. Constraints aur seedha hisaab use karo:

| Constraints | Sabse bada nateeja | Type |
|---|---|---|
| a, b ≤ 10^9, jawab a + b | 2·10^9 | `int` bas kaafi; `long long` zyada safe |
| a, b ≤ 10^5, jawab a × b | 10^10 | 64-bit |
| n ≤ 10^5 values, har ek ≤ 10^9, jawab unka jod | 10^14 | 64-bit |
| a ≤ 10^6, jawab a × a × a | 10^18 | 64-bit (bas) |

**Udaharan 1** khet ki do bhujaon ka guna karta hai, har ek 10^5 tak: area 10^10 ho sakta hai. **Udaharan 2** teen tankhwaah jodta hai, har ek 10^9 tak: total 3·10^9 ho sakta hai. Dono inputs `int` me aate hain; dono jawab nahi.

> **Note:** Pakka na ho to 64-bit use karo. Iski keemat lagbhag kuch nahi, aur overflow poora sawaal le doobta hai.
