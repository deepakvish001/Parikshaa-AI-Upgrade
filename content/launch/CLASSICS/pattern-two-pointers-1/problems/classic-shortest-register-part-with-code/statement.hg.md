Gaon ki library ka purana issue register ek lambi string `text` me type kiya gaya hai. Librarian ko ek chhota code `word` yaad hai. Register ka koi hissa code ko **chhupata** hai agar `word` ke letters us hisse me **usi kram me** aate hain, aur beech me koi bhi doosre letters ho sakte hain.

Hissa `text` ka aisa tukda hai jiske letters saath saath khade hain (ek substring).

**`text` ka sabse chhota hissa batao jo `word` ko chhupata hai.** Agar kai hisson ki sabse chhoti length barabar hai, to wo lo jo sabse baayein se shuru hota hai. Agar koi hissa code nahi chhupata, to jawab `-` hai.

Function `smallestPart(text, word)` likho (Python aur C me: `smallest_part`) jo wo hissa hi lautaye.
