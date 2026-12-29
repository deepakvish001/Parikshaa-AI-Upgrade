**`int compareNames(const char *a, const char *b, int *same)` likho.** Do naamon ko dictionary order mein compare karo, capital aur small letter ek hi maante hue.

Agar `a` `b` se pehle aata hai to `-1`, baad mein aata hai to `1`, aur dono ek hi naam hain to `0` return karo. Saath mein `*same` mein shuru ke un characters ki ginti rakho jo case ignore karke match karte hain.

Jis pehli position par naam alag hote hain wahi order tay karti hai. Agar ab tak sab match kiya aur ek naam khatam ho gaya, to chhota naam pehle aata hai.
