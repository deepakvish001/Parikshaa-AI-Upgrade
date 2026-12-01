Hash map ek general auzaar hai, aur uska kharcha hai: har key ki hashing, har entry ke liye extra memory, aur Java me har key aur ginti ke liye ek boxed `Integer` object. Jab keys chhote whole numbers hon, tab saada array wahi kaam tez aur aasaan karta hai:

| keys hain... | use karo |
|---|---|
| 0 se lagbhag 10^6 tak | C++ me `int cnt[MAXV + 1]`, Java me `int[] cnt` |
| negatives ke saath chhoti, maan lo -10 se 45 | offset wala array: `cnt[x + 10]` |
| lowercase letters | `int cnt[26]`, index `ch - 'a'` |
| 10^9 ya 10^18 tak, strings, tuples | hash map |

Array apni keys muft me **sorted kram** me bhi chalta hai. Hash map ka koi kram hi nahi.

Is section ka program 0 se 100 tak ke marks 101 ke array me ginta hai, aur wahi marks ek map me. Dono kehte hain mode 72 hai, 3 baar. 85 bhi 3 baar aata hai, aur tie niyam chhota mark chunta hai. Array me ye niyam muft hai: loop upar jaata hai aur strict `>` use karta hai. Map me ise likhna padta hai, kyunki keys kisi kram me nahi aati.

Phir Shimla ke weather station ke -10 se 45 tak ke raat ke temperatures `tc[t + 10]` se 56 slots me jaate hain. Loop unhe pehle se sorted print karta hai: `-10x1 -4x3 0x1 2x2 13x1 45x1`.

Array kab galat hai? Jab range memory ke liye bahut badi ho: 10^9 ints ko 4 GB chahiye. Ya jab bahut saare test cases hon aur har ek ke liye bada array saaf karna pade. Tab map jeetta hai, kyunki uska size alag keys ki ginti ke hisaab se hai, unki range ke hisaab se nahi.

> **Note:** Contest ki aadat: pehle limits padho. "Values up to 10^5" array kehta hai. "Values up to 10^9" map kehta hai, ya values sort karke runs gino.
