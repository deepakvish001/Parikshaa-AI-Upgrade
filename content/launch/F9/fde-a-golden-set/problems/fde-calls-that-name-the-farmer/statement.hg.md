Sawaal mein caller ka naam, gaon aur phone number badal do, aur baaki har word jaisa hai waisa rakho.

Crop advice line ke test sawaal record ki hui calls se aate hain. File baahar ki ek team ko jaayegi, isliye us se koi kisaan pehchaana nahi jaana chahiye.

**`take_out(call)` likho.** `call` ek dict hai jismein hain:

- `name`: ek ya zyada words, ya `null` agar caller ne nahi bataya;
- `village`: ek word ya `null`;
- `text`: sawaal, jiske words ke beech ek ek space hai.

`text` ke har word ke dono siron se `. , ? !` marks alag rakho; jo bacha wo uska **beech ka hissa** hai. Jo rule pehle lage wahi lo:

1. Beech ka hissa `name` ka koi ek word hai: wo `[name]` ban jaata hai.
2. Beech ka hissa `village` hai: wo `[village]` ban jaata hai.
3. Beech ke hisse mein `+` aur `-` hata kar sirf digits hain, aur wo **10 ya zyada** hain: wo `[number]` ban jaata hai.
4. Warna word jaisa hai bilkul waisa rehta hai.

Rule 1 aur 2 mein capital aur small letters barabar hain. Marks apni jagah wapas aate hain.

**Ye words badal kar text return karo.**
