Ek crop advice line ke test sawaal record ki hui calls se aate hain. Agle hafte file baahar ki ek team ke paas jaayegi, aur line ke vakeel likhte hain: "Is file se koi kisaan pehchaana na jaaye." Naam ke aas paas ke words rehne chahiye, warna sawaal kisi kaam ke nahi.

**`take_out(call)` likho.** `call` ek dict hai jismein `name` (ek ya zyada words, ya `null` agar caller ne nahi bataya), `village` (ek word ya `null`) aur `text`, yaani type kiya hua sawaal, hain. Text lautao jismein niji words badal diye gaye hon.

`text` ke words ke beech ek ek space hai. Har word ko alag se dekho. Uske dono siron se `. , ? !` marks alag rakho; jo bacha wo uska **beech ka hissa** hai. Jo rule pehle lage wahi lo:

1. Beech ka hissa `name` ke kisi ek word ke barabar hai: wo `[name]` ban jaata hai.
2. Beech ka hissa `village` ke barabar hai: wo `[village]` ban jaata hai.
3. Beech ke hisse mein `+` aur `-` hata kar sirf digits hain, aur wo **10 ya zyada** hain: wo `[number]` ban jaata hai.
4. Warna word jaisa hai bilkul waisa rehta hai.

Rule 1 aur 2 mein capital aur small letters barabar hain. Alag rakhe hue marks apni jagah wapas aate hain.
