Film set par har crew member ka badge ek chhote buffer se print hota hai. Text hai naam, phir `-`, phir department. Badge mein zyada se zyada `w` characters aate hain, isliye **us text ke sirf pehle `w` characters rakhe jaate hain**.

**`void make_badge(char *badge, int w, const char *name, const char *dept)` likho.** `badge` mein theek `w + 1` bytes ki jagah hai. Usme rakhe gaye characters ek sahi C string ke roop mein chhodo.

Aas paas ka program badge ko `[` aur `]` ke andar print karta hai. Agar `w + 1` bytes ke andar `\0` na ho, ya unke baad ka koi byte badal gaya ho, to wo `BROKEN` print karta hai.
