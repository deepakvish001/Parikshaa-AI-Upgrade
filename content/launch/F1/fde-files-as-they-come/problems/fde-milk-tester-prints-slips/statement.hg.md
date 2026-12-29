Test ki parchiyon wali text file padho aur har parchi ka ek dict banao.

Gaon ke milk centre ki test machine apni parchiyan is file mein save karti hai, aur dairy cooperative ko wo apne app mein chahiye:

```
MILK TEST
Sample: 12
Time: 06:42
Fat: 4.1

MILK TEST
Sample: 13
Remark: can no: 7, smell ok
```

**`read_slips(text)` likho.**

- Do parchiyon ko ek ya zyada khaali lines alag karti hain. Sirf spaces wali line bhi khaali hai. File khaali lines se shuru ya khatam bhi ho sakti hai.
- Colon wali line ek key aur uski value hai. Key **pehle** colon se pehle hai, value uske baad ka sab kuch. Dono ke kinaaron ke spaces kaato. Value khaali ho sakti hai.
- Bina colon wali line chhod do: wo sirf heading hai.
- Ek hi parchi mein key do baar aaye to baad wali value maani jaati hai.
- Jis block mein koi key nahi, usse koi parchi nahi banti.

**Ek list return karo jisme har parchi ka ek dict ho, file ke kram mein.** Saari values string hi rehti hain.
