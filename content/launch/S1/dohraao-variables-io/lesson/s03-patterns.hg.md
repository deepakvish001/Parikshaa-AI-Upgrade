Code likhne se pehle kahani padho aur **clues** dhoondho. Upar ki table is module me sabse zyada milne wale paanch clue dikhati hai.

Acchi aadat hai kaagaz par teen sawaalon ka jawab dena, isi kram me:

1. **Input:** kaunsi values, kis kram me, aur har ek sabse badi kitni ho sakti hai?
2. **Process:** kaunse operations? Kya koi bhaag hai (kaat ya ceil?), koi guna (overflow?), koi dashamlav (cast?)?
3. **Output:** bilkul kaunsa text, kaunse separators, kitne decimal?

> **Note:** Is module ke zyaadatar wrong answers sawaal 1 ki "sabse badi value" ya sawaal 3 ka "bilkul kaunsa text" chhodne se aate hain. Code se pehle dono likh lo.

**Sawaal 1 ki ek hal ki hui jaanch.** Maan lo statement kehta hai: "ek hall me `c` kursiyon ki `r` rows hain (1 ≤ r, c ≤ 10^5), aur ticket `p` rupaye ka hai (1 ≤ p ≤ 500). Bhare hall ke paise chhapo." Har kadam ki sabse badi value likho, sirf inputs ki nahi:

| Kadam | Sabse badi value | int me aayega? |
|---|---|---|
| r × c (seats) | 10^10 | nahi |
| seats × p (paise) | 5·10^12 | nahi |

To seats hi `int` ke liye bahut bade hain, daam se pehle hi. Sudhaar pehle guna se shuru hota hai: C++ me `1LL * r * c * p`, Java me `(long) r * c * p`. Ye table banane me ek minute lagta hai aur sabse bade test par Wrong Answer bachata hai.
