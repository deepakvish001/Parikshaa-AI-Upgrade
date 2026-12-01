Meena didi Jaipur ki ek chhoti handicraft export shop ka hisaab rakhti hain. Shop doosre deshon ke kharidaron ko invoices bhejti hai, aur unhe har amount **international style** me chahiye: **right se gine gaye 3 digits** ke har group se pehle ek comma. To `1234567` likha jaata hai `1,234,567`, aur `1000` likha jaata hai `1,000`.

Kuch amounts **negative** hain (wo paisa jo shop ko wapas dena hai). Negative amount apna minus sign aage rakhta hai, aur commas sirf digits ke beech jaate hain: `-1000` hai `-1,000`, kabhi `-,1000` ya `-,1,000` nahi. 1 se 3 digits wale numbers, aur `0`, me koi comma nahi lagta.

Tumhe `t` amounts milte hain. **Har amount uske commas ke saath print karo.**

Function `withCommas(x)` likho. Ise ek integer milta hai aur ye commas wala text lautata hai. Iske aas-paas ka program numbers padhta hai aur tumhara function jo lautaye wo print karta hai.

Amounts `10^18` tak jaate hain, isliye unhe 64-bit integers ki tarah padho (C++ me `long long`, Java me `long`). Apne function ke andar pehle number ko string banao (`to_string`, `String.valueOf`, `str`) aur uske digits ke saath kaam karo.

Ye Indian style (`12,34,567`) nahi hai, jisme pehle group ke baad wale groups 2 digits ke hote hain. Yahan har group 3 ka hai.
