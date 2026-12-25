Library festival mein guests ki list usi order mein rehti hai jis order mein wo jude. Kisi ko pata nahi kitne aayenge, isliye list zaroorat ke hisaab se badhni chahiye.

List ye struct hai: `names` strings ki array hai, `count` batata hai ki kitne naam hain, `cap` batata hai ki kitnon ki jagah hai.

```c
typedef struct { char **names; int count; int cap; } GuestList;
```

**Ye teen functions likho.**

- `void addGuest(GuestList *list, const char *name)` `name` ko list ke ant mein daalta hai. List `{NULL, 0, 0}` se shuru hoti hai.
- `int removeGuest(GuestList *list, const char *name)` bilkul isi naam ka **pehla** guest hatata hai aur `1` return karta hai. Baaki ka order wahi rehta hai. Aisa guest na ho to `0` return karta hai.
- `void freeGuests(GuestList *list)` list ka saara memory free karta hai.

In ke aas paas ka program likha hua hai. Wo har naam **ek hi buffer** mein padhta hai aur har command ke baad us buffer ko mita kar bhar deta hai. Ek naam list mein ek se zyada baar ho sakta hai.
