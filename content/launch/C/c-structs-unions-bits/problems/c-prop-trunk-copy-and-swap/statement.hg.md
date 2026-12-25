Film unit ke paas `n` prop trunks hain. Har trunk ek `Kit` hai: ek `label` (trunk ke apne 21 chars wale buffer ka pointer) aur 4 prop weights ka array `w`.

```c
typedef struct {
    char *label;
    int w[4];
} Kit;
```

**Do functions likho.**

- `void copyKit(Kit *dst, const Kit *src)` trunk `dst` mein `src` wala naam aur wahi weights rakhta hai. Uske baad dono trunks **independent** rehne chahiye: ek ka naam ya weight badalne se doosra kabhi nahi badalta. `dst` aur `src` ek hi trunk bhi ho sakte hain.
- `void swapKits(Kit *a, Kit *b)` dono trunks ke naam aur weights aapas mein badal deta hai.

Baaki program trunks aur commands padhta hai, rename ke liye `label` mein likhta hai, aur print karta hai.
