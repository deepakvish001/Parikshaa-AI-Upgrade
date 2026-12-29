Ad lines me har email address aur phone number ko ek mark se badlo, taaki model unhe na seekhe. Rules exact hain, taaki har cleaner same text de.

**Step 1, emails.** *Address run* in characters ka sabse lamba run hai: English letters, digits, `.`, `_`, `-` aur `@`. Run ke ant ke dots uska hissa nahi (wo waise rehte hain). Jo bacha wo email hai jab ye sab sach ho:

- usme theek ek `@` hai, aur usse pehle kam se kam ek character;
- `@` ke baad ka hissa har `.` par kaatne se kam se kam do tukde milein, aur har tukda khaali na ho aur sirf letters aur digits ho.

Har email `<EMAIL>` banta hai; baaki runs nahi badalte.

**Step 2, phones**, step 1 ke baad wale text par. *Digit run* digits ka sabse lamba run hai (theek pehle ya baad koi digit nahi).

- Theek 10 digits wala run jiska pehla digit 6, 7, 8 ya 9 ho, `<PHONE>` banta hai.
- `+` ke turant baad theek 12 digits wala run jo `91` se shuru ho aur teesra digit 6, 7, 8 ya 9 ho: `+` aur 12 digits saath me `<PHONE>` bante hain.

Aur koi digit nahi badalta, aur doosri kisi jagah ka `+` rehta hai.

**`mask_line(text)` likho.** Ye masked line, emails ki ginti aur phones ki ginti return karta hai.

Function ke aas paas ka program har ad padhta hai, masked lines print karta hai, aur har ad ke baad poore ad ke counts print karta hai.
