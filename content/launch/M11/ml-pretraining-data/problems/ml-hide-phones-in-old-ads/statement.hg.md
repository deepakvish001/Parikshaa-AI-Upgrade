Archive ke classified ads asli logon ke phone numbers aur e-mail addresses se bhare hain. Model ko ye nahi seekhne chahiye, isliye training se pehle har ek ko ek mark se badal diya jaata hai. Rules bilkul pakke hain, taaki har cleaner ek hi text de.

**Step 1, e-mails.** *Address run* in characters ki sabse lambi lagataar run hai: English letters, digits, `.`, `_`, `-` aur `@`. Run ke ant ke dots uska hissa nahi hain (wo waise hi rehte hain). Jo bacha wo e-mail hai jab ye sab sach ho:

- usme theek ek `@` hai, aur uske pehle kam se kam ek character;
- `@` ke baad wala hissa har `.` par kaatne se kam se kam do tukde deta hai, aur har tukda khaali nahi hai aur usme sirf letters aur digits hain.

Har e-mail `<EMAIL>` ban jaata hai; baaki runs waise hi rehte hain.

**Step 2, phones**, step 1 ke baad wale text par. *Digit run* digits ki sabse lambi lagataar run hai (uske theek pehle ya baad koi digit nahi).

- Theek 10 digits ka digit run jiska pehla digit 6, 7, 8 ya 9 hai, `<PHONE>` ban jaata hai.
- Ek `+` jiske theek baad theek 12 digits ka digit run ho jo `91` se shuru ho aur jiska teesra digit 6, 7, 8 ya 9 ho: `+` aur 12 digits milkar `<PHONE>` ban jaate hain.

Koi aur digit nahi badalta, aur kisi aur jagah ka `+` waise hi rehta hai.

**`mask_line(text)` likho.** Ye masked line, usme e-mails ki ginti aur phones ki ginti return karta hai.

Function ke aas paas ka program har ad padhta hai, masked lines print karta hai, aur har ad ke baad poore ad ki ginti print karta hai.
