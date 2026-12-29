Ek gaon ka milk centre har can ko ek chhoti machine se test karta hai. Shaam ko machine apni saari parchiyan ek text file mein save karti hai, aur dairy cooperative ko wo apne app mein chahiye. File aisi dikhti hai:

```
MILK TEST
Sample: 12
Time: 06:42
Fat: 4.1

MILK TEST
Sample: 13
Remark: can no: 7, smell ok
```

**`read_slips(text)` likho.** Ek list return karo jisme har parchi ka ek dict ho, file ke kram mein.

- Do parchiyon ke beech ek ya zyada khaali lines hoti hain. Sirf spaces wali line bhi khaali hai. File ke shuru aur ant mein khaali lines ho bhi sakti hain, nahi bhi.
- Colon wali line ek key aur uski value hai. Key wo hai jo **pehle** colon se pehle hai. Value uske baad ka sab kuch hai, chahe usme aur colon hon. Key aur value dono ke kinaaron ke spaces kaato. Value khaali ho sakti hai.
- Bina colon wali line sirf heading hai. Use chhod do.
- Ek hi parchi mein key do baar aaye to baad wali value maani jaati hai.
- Jis block mein koi key nahi, usse koi parchi nahi banti.

Saari values string hi rehti hain.
