Gaon ka water office meter readings haath se type karta hai, aur kai galat hoti hain. **`int read_meter(const char *s, long long lo, long long hi, long long *value)` likho.**

Sahi text ye hai: kitne bhi spaces, phir zyada se zyada ek sign `+` ya `-`, phir ek ya zyada digits, phir kitne bhi spaces, aur kuch nahi.

- Text sahi na ho to `1` return karo.
- Text sahi ho par uska number `lo` se chhota ya `hi` se bada ho to `2` return karo. Number kisi bhi C type ke liye bahut bada ho sakta hai.
- Warna number `*value` mein rakho aur `0` return karo.

Jo text sahi nahi hai wo `1` deta hai, uske digits kitne bhi bade hon. Library converters par nirbhar mat raho: loop khud likho.
