Festival desk apne announcements ek chhote notepad mein likhta hai. Text lines ki list hai, aur list aur har line dono badh sakti hain. Kisi bhi waqt poora text save ho sakta hai, aur koi bhi saved haalat baad mein wapas laayi ja sakti hai, **jitni baar chaho**.

```c
typedef struct { char *s; int len; int cap; } Line;
typedef struct { Line *lines; int n; int cap; } Text;
```

**Ye functions likho.** Text `{NULL, 0, 0}` se shuru hota hai. Positions 0 se gine jaate hain aur hamesha valid hote hain. Har `Line.s` zero byte par khatam hone wali normal string honi chahiye.

- `void insertLine(Text *t, int at, const char *word)` position `at` se pehle `word` wali nayi line daalta hai (`at` `n` ke barabar ho sakta hai).
- `void appendWord(Text *t, int at, const char *word)` `word` ke letters line `at` ke ant mein jodta hai.
- `void deleteLine(Text *t, int at)` line `at` hatata hai; baad ki lines upar aati hain.
- `Text copyText(const Text *t)` aisa snapshot return karta hai jo `t` se kuch bhi share nahi karta.
- `void restoreText(Text *t, const Text *snap)` `t` ko snapshot ke barabar karta hai. Baad ke edits se snapshot nahi badalna chahiye.
- `void freeText(Text *t)` sab kuch free karta hai.

In ke aas paas ka program likha hua hai. Wo har word ek hi buffer mein padhta hai aur har command ke baad use overwrite kar deta hai.
